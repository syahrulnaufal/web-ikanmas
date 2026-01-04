import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import {Head} from '@inertiajs/react';

export default function AdminDashboard({ auth }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-mytext dark:text-mytext-dark leading-tight">Admin Dashboard</h2>}
        >
            <Head title="Admin Dashboard" />

            <div className="py-6">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-mybg-2 dark:bg-mybg-2-dark overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-4 text-mytext dark:text-mytext-dark">
                            Selamat Datang, Admin! 
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}