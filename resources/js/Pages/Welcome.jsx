import { Head, Link } from '@inertiajs/react';
import DarkModeToggle from '@/Components/DarkModeToggle';
import PohonAnggotaSection from '@/Components/PohonAnggotaSection';

export default function Welcome({ auth, listPengurus }) {
    


    return (
        <div className='dark:bg-mybg-dark bg-mybg min-h-screen'>

        {/* 
        / -------------------------------------------------------------
        / Head
        / -------------------------------------------------------------
        / ini adalah kode untuk mengubah tulisan di tab browser, 
        */}
        <Head title="Welcome"></Head>


        {/* 
        / -------------------------------------------------------------
        / Top Navbar
        / -------------------------------------------------------------
        / ini adalah bagian navigasi yang terletak di bagian atas, 
        / navbar ini berisi login/register button, logo ikanmas, darkmode 
        */}
        <nav className="w-screen flex justify-between px-5 sm:px-10 py-4 sm:py-6 items-center">
            <div className='flex items-center pb-1'>
                <h2 className='dark:text-mytext-dark text-mytext font-anton font-bold text-3xl tracking-wider'>Ikanmas</h2>
            </div>
            <div className='flex gap-2 sm:gap-4 items-center'>

            <DarkModeToggle />

            {auth.user ? (
                <div>
                <Link
                    href={auth.user.role === 'admin' ? route('admin.dashboard') : route('dashboard')}
                    className="text-mytext transition hover:text-mytext/70 dark:text-mytext-dark dark:hover:text-mytext-dark/80"
                    >
                    Dashboard - {auth.user.role}
                </Link>
                </div>                        
                ) : (
                    <>
                    <Link
                        href={route('login')}
                        className="text-mytext transition hover:text-mytext-dark/70 dark:text-mytext-dark dark:hover:text-mytext/80"
                        >
                        Log in
                    </Link>
                    <Link
                        href={route('register')}
                        className="text-mytext transition hover:text-mytext-dark/70 dark:text-mytext-dark dark:hover:text-mytext/80"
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

        {/* 
        |----------------------------------------------------------
        | Blog Section
        |----------------------------------------------------------
        | ini adalah section blog yang menampilkan list 
        | blog yang ada di database 
         */}
        <Link 
            href={route('blog.index')} 
            className="text-mytext transition hover:text-mytext/70 dark:text-mytext-dark dark:hover:text-mytext-dark/80"
        >
            Lihat Blog Kami
        </Link>


        </div>
    );
}
