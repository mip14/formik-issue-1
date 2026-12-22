import type { TextFieldProps } from '@mui/material/TextField';
import { useField, useFormikContext } from 'formik';
import { useCallback, type ChangeEvent } from 'react';
import { TextField } from './text-field';

type FormikTextFieldProps = Omit<
    TextFieldProps,
    'name' | 'value' | 'onChange' | 'onBlur'
> & {
    name: string;
};

export function FormikTextField({
    name,
    helperText,
    ...restProps
}: FormikTextFieldProps) {
    const [field, meta, helpers] = useField(name);
    const { submitCount } = useFormikContext();
    const error = Boolean((meta.touched || submitCount > 0) && meta.error);
    const handleChange = useCallback(
        (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
            if (event.target.value === '') {
                void helpers.setValue(undefined);
            } else {
                field.onChange(event);
            }
        },
        [field.onChange, helpers.setValue]
    );
    return (
        <TextField
            {...restProps}
            {...field}
            value={field.value ?? ''}
            onChange={handleChange}
            error={error}
            helperText={error ? meta.error : helperText}
        />
    );
}
