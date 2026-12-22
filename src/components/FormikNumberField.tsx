import type { TextFieldProps } from '@mui/material/TextField';
import { useField, useFormikContext } from 'formik';
import { useCallback, useState, type ChangeEvent, useEffect } from 'react';
import z from 'zod';
import { TextField } from './text-field';

type FormikNumberFieldProps = Omit<
    TextFieldProps,
    'name' | 'value' | 'onChange' | 'onBlur' | 'type'
> & {
    name: string;
};

export function FormikNumberField({
    name,
    helperText,
    ...restProps
}: FormikNumberFieldProps) {
    const [field, meta, helpers] = useField(name);
    const { submitCount } = useFormikContext();
    const [stringValue, setStringValue] = useState(() =>
        field.value ? `${field.value}` : ''
    );
    const error = Boolean((meta.touched || submitCount > 0) && meta.error);

    useEffect(() => {
        setStringValue((prev) => {
            const parsed = prev === '' ? undefined : Number(prev);
            if (Object.is(parsed, field.value)) return prev;

            return field.value == null ? '' : String(field.value);
        });
    }, [field.value]);

    const handleChange = useCallback(
        (event: ChangeEvent<HTMLInputElement>) => {
            const { value } = event.target;
            const normalizedValue = value.replace(/[^0-9.-]/g, '');
            setStringValue(normalizedValue);
            if (normalizedValue === '') {
                helpers.setValue(undefined);
                return;
            }
            const numberValue = z.coerce.number().safeParse(normalizedValue);
            if (numberValue.success) {
                helpers.setValue(numberValue.data);
                return;
            }
            helpers.setValue(NaN);
        },
        [field.onChange, helpers.setValue]
    );
    return (
        <TextField
            {...restProps}
            {...field}
            value={stringValue}
            onChange={handleChange}
            error={error}
            helperText={error ? meta.error : helperText}
        />
    );
}
