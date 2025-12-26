import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, useForm } from '@inertiajs/react';

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('password.email'));
    };

    return (
        <GuestLayout>
            <Head title="Forgot Password" />

            {/* <br /> */}
            <div className="mb-4 text-base text-gray-600">
                Gek piye to Kang, Password kok iso lali ki lho...
            </div>
            <div className="mb-4 text-base text-gray-600">
                Tulis emailmu, atmin akan kirim link reset password ke emailmu
            </div>
            {/* <br />
            <br />
            <br /> */}

            {/* <a className="mt-4 mb-2 flex items-center justify-center text-lg" href='https://wa.me/628973434055' target='_blank'>
                <PrimaryButton className="ms-4" disabled={processing}>
                    Chat Atmin untuk Reset Password
                </PrimaryButton>
            </a> */}

            {status && (
                <div className="mb-4 text-sm font-medium text-green-600">
                    {status}
                </div>
            )}

            <form onSubmit={submit}>
                <TextInput
                    id="email"
                    type="email"
                    name="email"
                    value={data.email}
                    className="mt-1 block w-full"
                    isFocused={true}
                    onChange={(e) => setData('email', e.target.value)}
                    placeholder="anakIkanmas@gmail.com"
                />

                <InputError message={errors.email} className="mt-2" />

                <div className="mt-4 flex items-center justify-end">
                    <PrimaryButton className="ms-4" disabled={processing}>
                        Email Password Reset Link
                    </PrimaryButton>
                </div>
            </form>
        </GuestLayout>
    );
}
