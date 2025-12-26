import { useState } from 'react';

export default function Accordion({ title, children, icon }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="w-full rounded-xl bg-white dark:bg-zinc-900 shadow-[0px_4px_20px_rgba(0,0,0,0.05)] ring-1 ring-gray-100 dark:ring-zinc-800 transition-all duration-300 hover:shadow-md">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition-colors hover:bg-gray-50/50 dark:hover:bg-zinc-800/50 focus:outline-none"
            >
                <div className="flex items-center gap-4">
                    {icon && (
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 dark:bg-emerald-800 dark:text-emerald-400">
                            {icon}
                        </div>
                    )}
                    <span className="text-lg font-semibold text-gray-800 dark:text-gray-100">
                        {title}
                    </span>
                </div>
                <svg
                    className={`h-5 w-5 text-emerald-500 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                    />
                </svg>
            </button>
            <div
                className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
            >
                <div className="overflow-hidden">
                    <div className="px-3 pb-2 pt-0 text-base leading-relaxed text-gray-600 dark:text-gray-400">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
