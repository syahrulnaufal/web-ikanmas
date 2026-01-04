import { Link, Head } from '@inertiajs/react';
import { useState } from 'react';
import DarkModeToggle from '@/Components/DarkModeToggle';

export default function Index({ posts }) {
    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
            <Head title="Blog Ikanmas" />

            {/* Navbar */}
            <nav className="w-screen flex justify-between px-5 sm:px-10 py-4 sm:py-6 items-center bg-white dark:bg-gray-800 shadow-md">
                <div className='flex items-center pb-1'>
                    <Link href="/">
                        <h2 className='text-mytext dark:text-mytext-dark font-anton font-bold text-3xl tracking-wider'>Ikanmas Blog</h2>
                    </Link>
                </div>
                <div className='flex gap-2 sm:gap-4 items-center'>
                    <Link href="/" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium">
                        Beranda
                    </Link>
                    <DarkModeToggle />
                </div>
            </nav>

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {posts.data.map((post) => (
                            <div key={post.id} className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg hover:shadow-lg transition-shadow duration-300">
                                <div className="p-6">
                                    <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white line-clamp-2">
                                        <Link href={route('blog.show', post.slug)} className="hover:underline">
                                            {post.title}
                                        </Link>
                                    </h3>
                                    <div className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                                        Oleh {post.user.name} • {new Date(post.created_at).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
                                    </div>
                                    <div className="text-gray-700 dark:text-gray-300 mb-4 line-clamp-3" dangerouslySetInnerHTML={{ __html: post.content.substring(0, 150) + '...' }}>
                                        {/* Preview content (stripped tags ideally, but simple substring for now) */}
                                    </div>
                                    <Link 
                                        href={route('blog.show', post.slug)} 
                                        className="inline-flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-blue-500 focus:bg-blue-500 active:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition ease-in-out duration-150"
                                    >
                                        Baca Selengkapnya
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="mt-8 flex justify-center">
                        {posts.links.map((link, index) => (
                            link.url ? (
                                <Link
                                    key={index}
                                    href={link.url}
                                    className={`mx-1 px-4 py-2 border rounded-md ${
                                        link.active
                                            ? 'bg-blue-600 text-white border-blue-600'
                                            : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
                                    }`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ) : (
                                <span
                                    key={index}
                                    className="mx-1 px-4 py-2 border rounded-md bg-white dark:bg-gray-800 text-gray-400 dark:text-gray-600 border-gray-300 dark:border-gray-700 cursor-not-allowed"
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            )
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
