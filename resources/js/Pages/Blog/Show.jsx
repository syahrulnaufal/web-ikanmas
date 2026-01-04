import { Link, Head } from '@inertiajs/react';
import DarkModeToggle from '@/Components/DarkModeToggle';

export default function Show({ post }) {
    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
            <Head title={post.title} />

            {/* Navbar */}
            <nav className="w-screen flex justify-between px-5 sm:px-10 py-4 sm:py-6 items-center bg-white dark:bg-gray-800 shadow-md">
                <div className='flex items-center pb-1'>
                    <Link href="/">
                        <h2 className='text-mytext dark:text-mytext-dark font-anton font-bold text-3xl tracking-wider'>Ikanmas Blog</h2>
                    </Link>
                </div>
                <div className='flex gap-2 sm:gap-4 items-center'>
                    <Link href={route('blog.index')} className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium">
                        Kembali ke Blog
                    </Link>
                    <DarkModeToggle />
                </div>
            </nav>

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <article className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg p-6 sm:p-10">
                        {/* Header */}
                        <header className="mb-8 text-center">
                            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                                {post.title}
                            </h1>
                            <div className="text-gray-500 dark:text-gray-400">
                                Ditulis oleh <span className="font-semibold text-gray-700 dark:text-gray-300">{post.user.name}</span>
                                <span className="mx-2">•</span>
                                <time dateTime={post.created_at}>
                                    {new Date(post.created_at).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                                </time>
                            </div>
                        </header>

                        {/* Content */}
                        <div 
                            className="prose prose-lg dark:prose-invert max-w-none [&_img]:h-auto [&_img]:w-auto"
                            dangerouslySetInnerHTML={{ __html: post.content }}
                        />
                        
                        {/* Footer */}
                        <div className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-700">
                            <Link 
                                href={route('blog.index')}
                                className="text-blue-600 dark:text-blue-400 hover:underline"
                            >
                                &larr; Kembali ke Daftar Artikel
                            </Link>
                        </div>
                    </article>
                </div>
            </div>
        </div>
    );
}
