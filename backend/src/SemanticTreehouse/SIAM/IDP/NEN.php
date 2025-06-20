<?php

namespace SemanticTreehouse\SIAM\IDP;

use League\OAuth2\Client\Provider\ResourceOwnerInterface;
use SemanticTreehouse\SIAM\ProfileData;
use SemanticTreehouse\Exception\BadRequestException;

class NEN extends AbstractIDP
{
    public function getProfileData(ResourceOwnerInterface $resource): ProfileData
    {
        /** @var \League\OAuth2\Client\Provider\GenericResourceOwner $resource */
        $data = $resource->toArray();
        
        $profile = new ProfileData(
            $data['email']
            ?? throw new BadRequestException("Null value provided for resource id")
        );
        $profile->lastName = $data['name'];
        $profile->displayName = $data['name'] ?? $data['email'];
        $profile->setEmail($data['email']);
        
        if (isset($data['subscription'])) {
            $subscription = $data['subscription'];
            if (is_string($subscription)) {
                if (empty($subscription)) {
                    throw new BadRequestException("Empty subscription identifier provided");
                }
                $profile->subscriptionIds = [$subscription];
            } elseif (is_null($subscription)) {
                $profile->subscriptionIds = [];
            } else {
                throw new BadRequestException("Wrong data type provided for OAuth claim 'subscription'. Expected string|null. Provided: " . gettype($subscription));
            }
        } else {
            $profile->subscriptionIds = []; // clear subscriptions
        }

        // Organization information
        if (isset($data['company']) && !is_null($data['company'])) {
            if (empty($data['company'])) {
                throw new BadRequestException("Provided company name is empty string. This is not allowed. Please contact identity provider administrator");
            }
            $profile->organizationId = "idp:nen:{$data['company']}"; // we use company name because resource data does not contain an organization id
            $profile->organizationName = $data['company'];
        }
        
        return $profile;
    }
}
