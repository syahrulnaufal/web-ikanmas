<?php

namespace App\Http\Controllers;

use App\Models\ListPengurus;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class ListPengurusController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $listPengurus = ListPengurus::orderBy('tahun', 'desc')->orderBy('divisi')->get();

        return Inertia::render('Admin/ListPengurus/Index', [
            'listPengurus' => $listPengurus,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Admin/ListPengurus/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'tahun' => 'required|integer',
            'divisi' => 'required|string|max:255',
            'nama' => 'required|string|max:255',
            'foto' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'perkenalan' => 'required|string',
        ]);

        if ($request->hasFile('foto')) {
            $validated['foto'] = $request->file('foto')->store('pengurus', 'public');
        }

        ListPengurus::create($validated);

        return redirect()->route('admin.list-pengurus.index')->with('success', 'Data pengurus berhasil ditambahkan.');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $listPengurus = ListPengurus::findOrFail($id);

        return Inertia::render('Admin/ListPengurus/Edit', [
            'pengurus' => $listPengurus,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $listPengurus = ListPengurus::findOrFail($id);

        $rules = [
            'tahun' => 'required|integer',
            'divisi' => 'required|string|max:255',
            'nama' => 'required|string|max:255',
            'foto' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ];

        $validated = $request->validate($rules);

        if ($request->hasFile('foto')) {
            // Delete old photo if exists
            if ($listPengurus->foto) {
                Storage::disk('public')->delete($listPengurus->foto);
            }
            $validated['foto'] = $request->file('foto')->store('pengurus', 'public');
        }

        $listPengurus->update($validated);

        return redirect()->route('admin.list-pengurus.index')->with('success', 'Data pengurus berhasil diperbarui.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $listPengurus = ListPengurus::findOrFail($id);

        if ($listPengurus->foto) {
            Storage::disk('public')->delete($listPengurus->foto);
        }

        $listPengurus->delete();

        return redirect()->route('admin.list-pengurus.index')->with('success', 'Data pengurus berhasil dihapus.');
    }
}
