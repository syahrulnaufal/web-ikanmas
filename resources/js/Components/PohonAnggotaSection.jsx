import { useState } from 'react';
import Accordion from '@/Components/Accordion';


{/* 
|----------------------------------------------------------
|Pohon Anggota Section
|----------------------------------------------------------
| ini adalah section pohon anggota yang menampilkan list 
| pengurus ikanmas di setiap tahun 
*/}
export default function PohonAnggotaSection({ listPengurus }) {
    // Get unique years and sort them descending
    const availableYears = listPengurus ? [...new Set(listPengurus.map(item => item.tahun))].sort((a, b) => b - a) : [];
    const [year, setYear] = useState(availableYears.length > 0 ? availableYears[0] : new Date().getFullYear());

    return (
        <>
            <h1 className='sm:text-2xl text-xl font-bold text-center dark:text-white text-black'>Pengurus Ikanmas</h1>
            
            <div className="flex justify-center gap-2 mt-4 mb-6 flex-wrap">
                {listPengurus && [...new Set(listPengurus.map(item => item.tahun))]
                    .sort((a, b) => b - a)
                    .map((itemYear) => (
                    <button
                        key={itemYear}
                        onClick={() => setYear(itemYear)}
                        className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                            year === itemYear
                                ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/30 scale-105'
                                : 'bg-white dark:bg-zinc-800 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-zinc-700'
                        }`}
                    >
                        {itemYear}
                    </button>
                ))}
                
                {(!listPengurus || listPengurus.length === 0) && (
                     <p className="text-gray-500 italic text-sm">Belum ada data pengurus.</p>
                )}
            </div>

            <div className='max-w-[50em] min-h-max h-[30em] px-5 sm:px-10 py-4 sm:py-6 flex flex-col gap-4'>
                {/* Filter data based on selected year */}
                {listPengurus && listPengurus.filter(p => p.tahun === year).length > 0 ? (
                    // Group by Division
                    Object.entries(
                        listPengurus
                            .filter(p => p.tahun === year)
                            .reduce((acc, curr) => {
                                if (!acc[curr.divisi]) acc[curr.divisi] = [];
                                acc[curr.divisi].push(curr);
                                return acc;
                            }, {})
                    ).map(([divisi, members]) => (
                        <Accordion
                            key={divisi}
                            title={divisi}
                            icon={<i className="fa-solid fa-users"></i>}
                        >
                            <div className="space-y-2">
                                {members.length > 1 ? members.map((member) => (
                                    <Accordion
                                        key={member.id}
                                        title={member.nama}
                                        icon={
                                            member.foto ? (
                                                <img 
                                                    src={`/storage/${member.foto}`} 
                                                    alt={member.nama} 
                                                    className="h-full w-full rounded-lg object-cover"
                                                />
                                            ) : (
                                                <i className="fa-solid fa-user"></i>
                                            )
                                        }
                                    >
                                        <div className="flex items-start gap-4">
                                            {member.foto && (
                                                <img 
                                                    src={`/storage/${member.foto}`} 
                                                    alt={member.nama} 
                                                    className="h-24 w-24 rounded-md object-cover "
                                                />
                                            )}
                                            <div>
                                                <h2 className='text-lg font-bold'>{member.nama}</h2>
                                                <p className="text-sm text-gray-500">{divisi}</p>
                                            </div>
                                        </div>
                                    </Accordion>
                                )) : (
                                    <div className='flex items-center gap-4'>
                                        {members[0].foto && (
                                            <img 
                                                src={`/storage/${members[0].foto}`} 
                                                alt={members[0].nama} 
                                                className="h-16 w-16 rounded-full object-cover border-2 border-emerald-500"
                                            />
                                        )}
                                        <div className='flex flex-col gap-1'>
                                            <h2 className='text-lg font-bold'>{members[0].nama}</h2>
                                            <p className="text-sm text-gray-500">{divisi} Ikanmas {year}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </Accordion>
                    ))
                ) : (
                    <div className="text-center py-10">
                        <p className="text-gray-500 italic">Data pengurus tahun {year} belum tersedia.</p>
                    </div>
                )}
            </div>
        </>
    );
}
