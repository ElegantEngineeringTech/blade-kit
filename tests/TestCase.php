<?php

namespace Elegantly\Kit\Tests;

use Elegantly\Kit\KitServiceProvider;
use Illuminate\Database\Eloquent\Factories\Factory;
use Orchestra\Testbench\TestCase as Orchestra;

class TestCase extends Orchestra
{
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
        ];
    }

    public function getEnvironmentSetUp($app)
    {
        config()->set('database.default', 'testing');

        // The demo server compiles the views with Blaze, the tests don't: sharing them breaks the tests
        config()->set('view.compiled', __DIR__.'/../build/views');

        /*
        $migration = include __DIR__.'/../database/migrations/create_blade-kit_table.php.stub';
        $migration->up();
        */
    }
}
