import * as Yup from 'yup';

export const editProfileSchema = Yup.object().shape({
  name: Yup.string().required('Name is required'),
  bio: Yup.string()
    .max(150, 'Bio must be under 150 characters')
    .required('Bio is required'),
});
