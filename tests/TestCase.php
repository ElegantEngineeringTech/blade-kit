<?php

namespace Elegantly\Kit\Tests;

use Elegantly\Kit\KitServiceProvider;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\Artisan;
use Livewire\Blaze\Blaze;
use Livewire\Blaze\BlazeServiceProvider;
use Orchestra\Testbench\TestCase as Orchestra;

class TestCase extends Orchestra
{
    protected bool $blaze = false;

    /** Restarts the application with or without Blaze. */
    public function useBlaze(bool $blaze = true): void
    {
        $this->blaze = $blaze;

        $this->reloadApplication();

        if ($blaze) {
            // A view compiled before a component got its @blaze directive renders that component empty
            Artisan::call('view:clear');

            // Blaze hides the errors it gets while folding a component, and compiles it instead
            Blaze::throw();
        }
    }

    protected function setUp(): void
    {
        parent::setUp();

        Factory::guessFactoryNamesUsing(
            fn (string $modelName) => 'Elegantly\\Kit\\Database\\Factories\\'.class_basename($modelName).'Factory'
        );
    }

    protected function getPackageProviders($app)
    {
        return [
            KitServiceProvider::class,
            ...($this->blaze ? [BlazeServiceProvider::class] : []),
        ];
    }

    public function getEnvironmentSetUp($app)
    {
        config()->set('database.default', 'testing');

        // Views compiled with Blaze can't be shared with the ones compiled without it, nor with the demo server
        config()->set('view.compiled', __DIR__.'/../build/'.($this->blaze ? 'views-blaze' : 'views'));

        /*
        $migration = include __DIR__.'/../database/migrations/create_blade-kit_table.php.stub';
        $migration->up();
        */
    }
}
