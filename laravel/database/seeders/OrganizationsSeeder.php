<?php

namespace Database\Seeders;

use App\Models\Organization;
use Illuminate\Database\Seeder;

class OrganizationsSeeder extends Seeder
{
    public function run(): void
    {
        $organizations = [
            // Clients
            [
                'name' => 'PT Jaya Konstruksi Manggala Pratama',
                'logo_url' => '/images/clients/jkmp.png',
                'website_url' => 'https://www.jkmp.co.id',
                'kind' => 'client',
                'display_order' => 1,
                'status' => 'active',
            ],
            [
                'name' => 'PT Wijaya Karya Building',
                'logo_url' => '/images/clients/wika.png',
                'website_url' => 'https://www.wika.co.id',
                'kind' => 'client',
                'display_order' => 2,
                'status' => 'active',
            ],
            [
                'name' => 'PT Adhi Karya Persada',
                'logo_url' => '/images/clients/adhi.png',
                'website_url' => 'https://www.adhi.co.id',
                'kind' => 'client',
                'display_order' => 3,
                'status' => 'active',
            ],
            [
                'name' => 'PT Pembangunan Perumahan',
                'logo_url' => '/images/clients/pp.png',
                'website_url' => 'https://www.ptpp.co.id',
                'kind' => 'client',
                'display_order' => 4,
                'status' => 'active',
            ],
            [
                'name' => 'PT Nindya Karya',
                'logo_url' => '/images/clients/nindya.png',
                'website_url' => 'https://www.nindyakarya.co.id',
                'kind' => 'client',
                'display_order' => 5,
                'status' => 'active',
            ],
            [
                'name' => 'PT Waskita Karya',
                'logo_url' => '/images/clients/waskita.png',
                'website_url' => 'https://www.waskita.co.id',
                'kind' => 'client',
                'display_order' => 6,
                'status' => 'active',
            ],
            [
                'name' => 'PT Hutama Karya',
                'logo_url' => '/images/clients/hutama.png',
                'website_url' => 'https://www.hutamakarya.com',
                'kind' => 'client',
                'display_order' => 7,
                'status' => 'active',
            ],
            [
                'name' => 'PT Ciputra Development',
                'logo_url' => '/images/clients/ciputra.png',
                'website_url' => 'https://www.ciputra.com',
                'kind' => 'client',
                'display_order' => 8,
                'status' => 'active',
            ],
            [
                'name' => 'PT Sinar Mas Land',
                'logo_url' => '/images/clients/sinarmas.png',
                'website_url' => 'https://www.sinarmasland.com',
                'kind' => 'client',
                'display_order' => 9,
                'status' => 'active',
            ],
            [
                'name' => 'PT Agung Podomoro Land',
                'logo_url' => '/images/clients/agungpodomoro.png',
                'website_url' => 'https://www.agungpodomoro.com',
                'kind' => 'client',
                'display_order' => 10,
                'status' => 'active',
            ],
            // Partners
            [
                'name' => 'Schneider Electric Indonesia',
                'logo_url' => '/images/partners/schneider.png',
                'website_url' => 'https://www.se.com/id',
                'kind' => 'partner',
                'display_order' => 11,
                'status' => 'active',
            ],
            [
                'name' => 'Siemens Indonesia',
                'logo_url' => '/images/partners/siemens.png',
                'website_url' => 'https://www.siemens.com/id',
                'kind' => 'partner',
                'display_order' => 12,
                'status' => 'active',
            ],
            [
                'name' => 'Daikin Indonesia',
                'logo_url' => '/images/partners/daikin.png',
                'website_url' => 'https://www.daikin.co.id',
                'kind' => 'partner',
                'display_order' => 13,
                'status' => 'active',
            ],
            [
                'name' => 'Johnson Controls',
                'logo_url' => '/images/partners/johnson.png',
                'website_url' => 'https://www.johnsoncontrols.com',
                'kind' => 'partner',
                'display_order' => 14,
                'status' => 'active',
            ],
            [
                'name' => 'Honeywell Indonesia',
                'logo_url' => '/images/partners/honeywell.png',
                'website_url' => 'https://www.honeywell.com/id',
                'kind' => 'partner',
                'display_order' => 15,
                'status' => 'active',
            ],
            [
                'name' => 'Grundfos Indonesia',
                'logo_url' => '/images/partners/grundfos.png',
                'website_url' => 'https://www.grundfos.com/id',
                'kind' => 'partner',
                'display_order' => 16,
                'status' => 'active',
            ],
            [
                'name' => 'ABB Indonesia',
                'logo_url' => '/images/partners/abb.png',
                'website_url' => 'https://new.abb.com/id',
                'kind' => 'partner',
                'display_order' => 17,
                'status' => 'active',
            ],
            [
                'name' => 'Trane Indonesia',
                'logo_url' => '/images/partners/trane.png',
                'website_url' => 'https://www.trane.com',
                'kind' => 'partner',
                'display_order' => 18,
                'status' => 'active',
            ],
            [
                'name' => 'Wilo Indonesia',
                'logo_url' => '/images/partners/wilo.png',
                'website_url' => 'https://wilo.com/id',
                'kind' => 'partner',
                'display_order' => 19,
                'status' => 'active',
            ],
            [
                'name' => 'Carrier Indonesia',
                'logo_url' => '/images/partners/carrier.png',
                'website_url' => 'https://www.carrier.com/carrier/id/id',
                'kind' => 'partner',
                'display_order' => 20,
                'status' => 'active',
            ],
        ];

        foreach ($organizations as $organization) {
            Organization::create($organization);
        }
    }
}
