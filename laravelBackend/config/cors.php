<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Cross-Origin Resource Sharing (CORS) Configuration
    |--------------------------------------------------------------------------
    |
    | Here you may configure your settings for cross-origin resource sharing
    | or "CORS". This determines what cross-origin operations may execute
    | in web browsers. You are free to adjust these settings as needed.
    |
    | Learn more: https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS
    |
    */

    'paths' => ['api/*', 'sanctum/csrf-cookie'],

    /*
    |--------------------------------------------------------------------------
    | Allowed Methods
    |--------------------------------------------------------------------------
    |
    | Specify which HTTP methods are allowed for cross-origin requests.
    | Using ['*'] means all standard methods (GET, POST, PUT, DELETE, etc.)
    | will be accepted.
    |
    */

    'allowed_methods' => ['*'],

    /*
    |--------------------------------------------------------------------------
    | Allowed Origins
    |--------------------------------------------------------------------------
    |
    | Define which origins (domains) are permitted to access your API.
    | You can use ['*'] to allow all, or restrict to your frontend’s domain.
    |
    | Example for local dev:
    | ['http://localhost:5173', 'http://127.0.0.1:5173']
    |
    */

    'allowed_origins' => ['http://localhost:5173', 'http://127.0.0.1:5173'],

    /*
    |--------------------------------------------------------------------------
    | Allowed Headers
    |--------------------------------------------------------------------------
    |
    | These headers can be sent in cross-origin requests. Using ['*']
    | is usually safe for APIs that you control.
    |
    */

    'allowed_headers' => ['*'],

    /*
    |--------------------------------------------------------------------------
    | Exposed Headers
    |--------------------------------------------------------------------------
    |
    | These headers are exposed to the browser, making them accessible to
    | JavaScript in your frontend if needed.
    |
    */

    'exposed_headers' => [],

    /*
    |--------------------------------------------------------------------------
    | Max Age
    |--------------------------------------------------------------------------
    |
    | This determines how long the results of a preflight request
    | (OPTIONS request) can be cached in seconds.
    |
    */

    'max_age' => 0,

    /*
    |--------------------------------------------------------------------------
    | Supports Credentials
    |--------------------------------------------------------------------------
    |
    | Whether or not the response to the request can be exposed when the
    | credentials flag is true. Set to true if your frontend uses cookies
    | or Authorization headers.
    |
    */

    'supports_credentials' => true,

];
