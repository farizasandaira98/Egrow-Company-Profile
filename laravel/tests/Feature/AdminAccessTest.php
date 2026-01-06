<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminAccessTest extends TestCase
{
    use RefreshDatabase;

    /**
     * Test that guests cannot access admin routes
     */
    public function test_guests_cannot_access_admin_dashboard(): void
    {
        $response = $this->get('/admin/dashboard');

        $response->assertRedirect('/admin/login');
    }

    /**
     * Test that regular authenticated users with disabled status cannot access admin routes
     */
    public function test_disabled_users_cannot_access_admin_dashboard(): void
    {
        $user = User::factory()->create([
            'status' => 'disabled',
        ]);

        $response = $this->actingAs($user)->get('/admin/dashboard');

        $response->assertRedirect('/admin/login');
    }

    /**
     * Test that active users can access admin dashboard
     */
    public function test_active_users_can_access_admin_dashboard(): void
    {
        $user = User::factory()->create([
            'status' => 'active',
            'role' => 'super_admin',
        ]);

        $response = $this->actingAs($user)->get('/admin/dashboard');

        $response->assertStatus(200);
    }

    /**
     * Test that editors can access posts page
     */
    public function test_editors_can_access_posts_page(): void
    {
        $user = User::factory()->create([
            'status' => 'active',
            'role' => 'editor',
        ]);

        $response = $this->actingAs($user)->get('/admin/artikel');

        $response->assertStatus(200);
    }

    /**
     * Test that editors can access projects page
     */
    public function test_editors_can_access_projects_page(): void
    {
        $user = User::factory()->create([
            'status' => 'active',
            'role' => 'editor',
        ]);

        $response = $this->actingAs($user)->get('/admin/portofolio');

        $response->assertStatus(200);
    }

    /**
     * Test that editors cannot access super admin only pages
     */
    public function test_editors_cannot_access_users_page(): void
    {
        $user = User::factory()->create([
            'status' => 'active',
            'role' => 'editor',
        ]);

        $response = $this->actingAs($user)->get('/admin/users');

        $response->assertStatus(403);
    }

    /**
     * Test that super admins can access all admin pages
     */
    public function test_super_admins_can_access_all_admin_pages(): void
    {
        $user = User::factory()->create([
            'status' => 'active',
            'role' => 'super_admin',
        ]);

        $pages = [
            '/admin/dashboard',
            '/admin/beranda',
            '/admin/tentang-kami',
            '/admin/layanan',
            '/admin/artikel',
            '/admin/portofolio',
            '/admin/klien-mitra',
            '/admin/leads',
            '/admin/seo',
            '/admin/users',
            '/admin/media',
            '/admin/audit',
        ];

        foreach ($pages as $page) {
            $response = $this->actingAs($user)->get($page);
            $response->assertStatus(200, "Failed to access {$page}");
        }
    }

    /**
     * Test admin login redirect
     */
    public function test_admin_login_redirects_to_login_page(): void
    {
        $response = $this->get('/admin/login');

        $response->assertRedirect('/login');
    }
}
