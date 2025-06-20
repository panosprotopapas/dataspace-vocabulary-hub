<?php

namespace SemanticTreehouse\SIAM\IDP;

use Ampersand\AmpersandApp;
use League\OAuth2\Client\Provider\AbstractProvider;
use League\OAuth2\Client\Provider\ResourceOwnerInterface;
use League\OAuth2\Client\Token\AccessToken;
use Psr\Http\Message\ResponseInterface;
use SemanticTreehouse\SIAM\ProfileData;
use Slim\Http\Request;

use function Ampersand\Misc\makeValidURL;

/**
 * This is a fake Identity Provider that can be used to create a login entry on the frontend
 * that links to the admin login API endpoint. This is only enabled with production mode
 * false, so be sure to only add this IDP option for debug/review environments.
 */
class ReviewAdminFakeIDP implements IDPInterface
{
    public function __construct(
        private readonly string $id,
        private readonly array $providerConfig,
        private readonly AmpersandApp $app
    ) {
    }

    public function getId(): string
    {
        return $this->id;
    }

    public function getName(): string
    {
        return "Admin";
    }

    public function getLogoUrl(): string
    {
        return "assets/images/logo-sth-dark.svg";
    }

    public function getOAuthProvider(): AbstractProvider
    {
        $settings = $this->app->getSettings();
        $loginUrl = makeValidURL(
            'api/v1/admin/test/login/admin',
            $settings->get('global.serverURL')
        );

        return new class ($loginUrl) extends AbstractProvider
        {
            public function __construct(private readonly string $loginUrl)
            {
                parent::__construct();
            }

            public function getAuthorizationUrl(array $options = []): string
            {
                return $this->loginUrl;
            }

            public function getBaseAuthorizationUrl()
            {
                throw new \Exception("Not implemented");
            }

            public function getBaseAccessTokenUrl(array $params)
            {
                throw new \Exception("Not implemented");
            }

            public function getResourceOwnerDetailsUrl(AccessToken $token)
            {
                throw new \Exception("Not implemented");
            }

            protected function getDefaultScopes()
            {
                throw new \Exception("Not implemented");
            }

            protected function checkResponse(ResponseInterface $response, $data)
            {
                throw new \Exception("Not implemented");
            }

            protected function createResourceOwner(array $response, AccessToken $token)
            {
                throw new \Exception("Not implemented");
            }
        };
    }

    public function getAuthorizationOptions(): array
    {
        return [];
    }

    public function getProfileData(ResourceOwnerInterface $resource): ProfileData
    {
        return new ProfileData("admin");
    }

    public function handleCallbackError(Request $request): void
    {
    }

    public function createAccountIfNotExist(): bool
    {
        return false;
    }

    public function linkOrganizationByExternalId(): bool
    {
        return false;
    }

    public function createOrganizationIfNotExist(): bool
    {
        return false;
    }
}
