<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Priority;

class PrioritySeeder extends Seeder
{
    public function run(): void
    {
        $criteria = [
            ['name' => 'Profesionalisme', 'type' => 'criteria', 'weight' => 0.4798, 'parent_id' => null],
            ['name' => 'Kompetensi & Keterampilan', 'type' => 'criteria', 'weight' => 0.4057, 'parent_id' => null],
            ['name' => 'Pelayanan & Komunikasi', 'type' => 'criteria', 'weight' => 0.1146, 'parent_id' => null],
        ];

        foreach ($criteria as $crit) {
            Priority::create($crit);
        }

    
        $prof = Priority::where('name', 'Profesionalisme')->first();
        $comp = Priority::where('name', 'Kompetensi & Keterampilan')->first();
        $serv = Priority::where('name', 'Pelayanan & Komunikasi')->first();

    
        $subcriteria = [
        
            ['name' => 'Tanggung Jawab', 'type' => 'subcriteria', 'weight' => 0.0778, 'parent_id' => $prof->id],
            ['name' => 'Etika Kerja', 'type' => 'subcriteria', 'weight' => 0.4355, 'parent_id' => $prof->id],
            ['name' => 'Kedisiplinan', 'type' => 'subcriteria', 'weight' => 0.4868, 'parent_id' => $prof->id],

        
            ['name' => 'Kemampuan Teknis', 'type' => 'subcriteria', 'weight' => 0.1060, 'parent_id' => $comp->id],
            ['name' => 'Pengalaman Kerja', 'type' => 'subcriteria', 'weight' => 0.2600, 'parent_id' => $comp->id],
            ['name' => 'Pemecahan Masalah', 'type' => 'subcriteria', 'weight' => 0.6340, 'parent_id' => $comp->id],

        
            ['name' => 'Pelayanan Pasien', 'type' => 'subcriteria', 'weight' => 0.0825, 'parent_id' => $serv->id],
            ['name' => 'Kerjasama Tim', 'type' => 'subcriteria', 'weight' => 0.1933, 'parent_id' => $serv->id],
            ['name' => 'Komunikasi Efektif', 'type' => 'subcriteria', 'weight' => 0.7242, 'parent_id' => $serv->id],
        ];

        foreach ($subcriteria as $sub) {
            Priority::create($sub);
        }
    }
}
