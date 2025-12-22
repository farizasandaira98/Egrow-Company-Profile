<?php

namespace App\Livewire\Admin;

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Livewire\Attributes\Layout;
use Livewire\Component;
use Livewire\WithPagination;

#[Layout('components.admin-layout', [
    'title' => 'Pengguna & Hak Akses',
    'subtitle' => 'Super Admin vs Editor, status active/disabled.',
])]
class UsersPage extends Component
{
    use WithPagination;

    public string $search = '';
    public string $status = 'all';
    public string $role = 'all';
    public int $perPage = 10;

    public bool $showForm = false;

    public User $editing;
    public string $password = '';

    protected $queryString = [
        'search' => ['except' => ''],
        'status' => ['except' => 'all'],
        'role' => ['except' => 'all'],
    ];

    public function mount(): void
    {
        $this->editing = $this->blankUser();
    }

    public function updated($name): void
    {
        if (str_starts_with($name, 'search') || str_starts_with($name, 'status') || str_starts_with($name, 'role')) {
            $this->resetPage();
        }
    }

    public function startCreate(): void
    {
        $this->editing = $this->blankUser();
        $this->password = '';
        $this->showForm = true;
    }

    public function edit(User $user): void
    {
        $this->editing = $user;
        $this->password = '';
        $this->showForm = true;
    }

    public function save(): void
    {
        $rules = [
            'editing.name' => ['required', 'string', 'max:255'],
            'editing.email' => ['required', 'email', Rule::unique('users', 'email')->ignore($this->editing->id)],
            'editing.role' => ['required', Rule::in(['super_admin', 'editor'])],
            'editing.status' => ['required', Rule::in(['active', 'disabled'])],
        ];

        if (!$this->editing->exists || $this->password !== '') {
            $rules['password'] = ['required', 'string', 'min:8'];
        }

        $data = $this->validate($rules);

        if ($this->editing->exists && $this->editing->role === 'super_admin' && ($data['editing']['role'] ?? $this->editing->role) !== 'super_admin') {
            if ($this->superAdminCount() <= 1) {
                $this->addError('editing.role', 'Tidak dapat menurunkan super admin terakhir.');
                return;
            }
        }

        $this->editing->fill($data['editing']);

        if ($this->password !== '') {
            $this->editing->password = Hash::make($this->password);
        }

        $this->editing->save();

        $this->showForm = false;
        $this->editing = $this->blankUser();
        $this->password = '';
    }

    public function delete(User $user): void
    {
        if ($user->role === 'super_admin' && $this->superAdminCount() <= 1) {
            $this->addError('delete', 'Tidak dapat menghapus super admin terakhir.');
            return;
        }
        $user->delete();
    }

    protected function superAdminCount(): int
    {
        return User::where('role', 'super_admin')->count();
    }

    public function getUsersProperty()
    {
        return User::query()
            ->when($this->search !== '', function ($q) {
                $q->where(function ($qq) {
                    $qq->where('name', 'like', "%{$this->search}%")
                        ->orWhere('email', 'like', "%{$this->search}%");
                });
            })
            ->when($this->status !== 'all', fn ($q) => $q->where('status', $this->status))
            ->when($this->role !== 'all', fn ($q) => $q->where('role', $this->role))
            ->orderBy('name')
            ->paginate($this->perPage);
    }

    protected function blankUser(): User
    {
        return new User([
            'name' => '',
            'email' => '',
            'role' => 'editor',
            'status' => 'active',
        ]);
    }

    public function render()
    {
        return view('livewire.admin.users-page', [
            'users' => $this->users,
        ]);
    }
}
