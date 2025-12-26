import { Head, Link } from '@inertiajs/react';
import DarkModeToggle from '@/Components/DarkModeToggle';
import OrganizationStructure from '@/Components/PohonAnggotaSection';
import PohonAnggotaSection from '@/Components/PohonAnggotaSection';

export default function Welcome({ auth, listPengurus }) {
    


    return (
        <div className='dark:bg-[#0F0E0E] bg-[#F4F4F4] min-h-screen'>

        <Head title="Welcome"></Head>

        <nav className="w-screen flex justify-between px-5 sm:px-10 py-4 sm:py-6 items-center">
            <div className='flex items-center pb-1'>
                <h2 className='dark:text-white text-black font-bold text-2xl'>Ikanmas</h2>
            </div>
            <div className='flex gap-2 sm:gap-4 items-center'>

            <DarkModeToggle />

            {auth.user ? (
                <div>
                <Link
                    href={auth.user.role === 'admin' ? route('admin.dashboard') : route('dashboard')}
                    className="text-black transition hover:text-black/70 dark:text-white dark:hover:text-white/80"
                    >
                    Dashboard
                </Link>
                </div>                        
                ) : (
                    <>
                    <Link
                        href={route('login')}
                        className="text-black transition hover:text-black/70 dark:text-white dark:hover:text-white/80"
                        >
                        Log in
                    </Link>
                    <Link
                        href={route('register')}
                        className="text-black transition hover:text-black/70 dark:text-white dark:hover:text-white/80"
                        >
                        Register
                    </Link>
                </>
            )}
            </div>
        </nav>
        
        {/* 
        |----------------------------------------------------------
        |Pohon Anggota Section
        |----------------------------------------------------------
        | ini adalah section pohon anggota yang menampilkan list 
        | pengurus ikanmas di setiap tahun 
        */}
        <PohonAnggotaSection listPengurus={listPengurus} />


        </div>
    );
}
