<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PagesController extends Controller
{
    public function home()
    {
        return inertia('Home');
    }

    public function articles()
    {
        return inertia('ArticlesPage');
    }

        public function articlespage()
    {
        return inertia('Articles');
    }

    public function contactUs()
    {
        return inertia('ContactUs');
    }

    public function partnerships()
    {
        return inertia('Partnerships');
    }
}
