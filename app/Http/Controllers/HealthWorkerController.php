<?php

namespace App\Http\Controllers;

use App\Models\HealthWorker;
use App\Models\Priority;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class HealthWorkerController extends Controller
{
    public function index()
    {
        $workers = HealthWorker::latest()->get();

        return Inertia::render('Candidates', [
            'workers' => $workers,
            "priorities"=>Priority::all()
        ]);
    }

    public function store(Request $request)
    {
        $competenceParent = Priority::where('name', 'Kompetensi & Keterampilan')
            ->where('type', 'criteria')
            ->value('id');

        $serviceParent = Priority::where('name', 'Pelayanan & Komunikasi')
            ->where('type', 'criteria')
            ->value('id');

        $profesionalismParent = Priority::where('name', 'Profesionalisme')
            ->where('type', 'criteria')
            ->value('id');

        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],

            'competence' => [
                'required',
                Rule::exists('priorities', 'id')->where(function ($query) use ($competenceParent) {
                    $query->where('parent_id', $competenceParent)
                        ->where('type', 'subcriteria');
                }),
            ],

            'service' => [
                'required',
                Rule::exists('priorities', 'id')->where(function ($query) use ($serviceParent) {
                    $query->where('parent_id', $serviceParent)
                        ->where('type', 'subcriteria');
                }),
            ],

            'profesionalism' => [
                'required',
                Rule::exists('priorities', 'id')->where(function ($query) use ($profesionalismParent) {
                    $query->where('parent_id', $profesionalismParent)
                        ->where('type', 'subcriteria');
                }),
            ],
        ]);

        HealthWorker::create($data);

        return back()->with('success', 'Berhasil menambahkan tenaga kesehatan.');
    }

    public function create()
    {


        return Inertia::render("CreateCandidate", ["priorities" => Priority::all()]);
    }

    public function destroy(HealthWorker $healthWorker)
    {


        $healthWorker->delete();

        return redirect()->back()->with('success', 'Data tenaga kesehatan berhasil dihapus.');
    }
}
