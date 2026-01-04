import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';

export default function Edit({ auth, pengurus }) {
    const { data, setData, post, processing, errors } = useForm({
        tahun: pengurus.tahun,
        divisi: pengurus.divisi,
        nama: pengurus.nama,
        foto: null,
        perkenalan: pengurus.perkenalan || '',
        _method: 'PUT', // Method spoofing for file upload in Inertia
    });

    const submit = (e) => {
        e.preventDefault();
        // Use post instead of put for file uploads with method spoofing
        post(route('admin.list-pengurus.update', pengurus.id));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Edit Pengurus</h2>}
        >
            <Head title="Edit Pengurus" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <form onSubmit={submit}>
                            <div>
                                <InputLabel htmlFor="tahun" value="Tahun" />
                                <TextInput
                                    id="tahun"
                                    type="number"
                                    name="tahun"
                                    value={data.tahun}
                                    className="mt-1 block w-full"
                                    onChange={(e) => setData('tahun', e.target.value)}
                                    required
                                />
                                <InputError message={errors.tahun} className="mt-2" />
                            </div>

                            <div className="mt-4">
                                <InputLabel htmlFor="divisi" value="Divisi" />
                                <TextInput
                                    id="divisi"
                                    type="text"
                                    name="divisi"
                                    value={data.divisi}
                                    className="mt-1 block w-full"
                                    onChange={(e) => setData('divisi', e.target.value)}
                                    required
                                />
                                <InputError message={errors.divisi} className="mt-2" />
                            </div>

                            <div className="mt-4">
                                <InputLabel htmlFor="nama" value="Nama" />
                                <TextInput
                                    id="nama"
                                    type="text"
                                    name="nama"
                                    value={data.nama}
                                    className="mt-1 block w-full"
                                    onChange={(e) => setData('nama', e.target.value)}
                                    required
                                />
                                <InputError message={errors.nama} className="mt-2" />
                            </div>

                            <div className="mt-4">
                                <InputLabel htmlFor="foto" value="Foto Profil (Opsional)" />
                                {pengurus.foto && (
                                    <div className="mb-2">
                                        <img 
                                            src={`/storage/${pengurus.foto}`} 
                                            alt="Current Profile" 
                                            className="w-20 h-20 object-cover rounded-full border border-gray-300"
                                        />
                                        <p className="text-xs text-gray-500 mt-1">Foto saat ini</p>
                                    </div>
                                )}
                                <input
                                    id="foto"
                                    type="file"
                                    name="foto"
                                    className="mt-1 block w-full text-sm text-gray-500
                                    file:mr-4 file:py-2 file:px-4
                                    file:rounded-full file:border-0
                                    file:text-sm file:font-semibold
                                    file:bg-indigo-50 file:text-indigo-700
                                    hover:file:bg-indigo-100"
                                    onChange={(e) => setData('foto', e.target.files[0])}
                                    accept="image/*"
                                />
                                <InputError message={errors.foto} className="mt-2" />
                            </div>

                            <div className="mt-4">
                                <InputLabel htmlFor="perkenalan" value="Perkenalan Singkat" />
                                <textarea
                                    id="perkenalan"
                                    name="perkenalan"
                                    value={data.perkenalan}
                                    className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                                    onChange={(e) => setData('perkenalan', e.target.value)}
                                    rows="3"
                                ></textarea>
                                <InputError message={errors.perkenalan} className="mt-2" />
                            </div>

                            <div className="flex items-center justify-end mt-4">
                                <PrimaryButton className="ml-4" disabled={processing}>
                                    Simpan Perubahan
                                </PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
