<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PublicPagesTest extends TestCase
{
    /**
     * Test home page can be accessed
     */
    public function test_home_page_can_be_accessed(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200);
        $response->assertViewIs('site.home');
    }

    /**
     * Test about page can be accessed
     */
    public function test_about_page_can_be_accessed(): void
    {
        $response = $this->get('/tentang-kami');

        $response->assertStatus(200);
        $response->assertViewIs('site.about');
    }

    /**
     * Test services page can be accessed
     */
    public function test_services_page_can_be_accessed(): void
    {
        $response = $this->get('/layanan');

        $response->assertStatus(200);
        $response->assertViewIs('site.services');
    }

    /**
     * Test portfolio page can be accessed
     */
    public function test_portfolio_page_can_be_accessed(): void
    {
        $response = $this->get('/portofolio');

        $response->assertStatus(200);
        $response->assertViewIs('site.portfolio');
    }

    /**
     * Test organizations page can be accessed
     */
    public function test_organizations_page_can_be_accessed(): void
    {
        $response = $this->get('/klien-mitra');

        $response->assertStatus(200);
        $response->assertViewIs('site.organizations');
    }

    /**
     * Test insight page can be accessed
     */
    public function test_insight_page_can_be_accessed(): void
    {
        $response = $this->get('/insight');

        $response->assertStatus(200);
        $response->assertViewIs('site.insight');
    }

    /**
     * Test contact page can be accessed
     */
    public function test_contact_page_can_be_accessed(): void
    {
        $response = $this->get('/kontak');

        $response->assertStatus(200);
        $response->assertViewIs('site.contact');
    }
}
