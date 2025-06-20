<?php

namespace SemanticTreehouse\SIAM\IDP;

use League\OAuth2\Client\Provider\ResourceOwnerInterface;
use SemanticTreehouse\SIAM\ProfileData;
use SemanticTreehouse\Exception\BadRequestException;

class Ketenstandaard extends OpenID
{
    public function getProfileData(ResourceOwnerInterface $resource): ProfileData
    {
        $profile = parent::getProfileData($resource);
        $data = $resource->toArray();
        
        if (isset($data['participant_of'])) {
            $participantOf = $data['participant_of'];
            if (is_array($participantOf)) {
                $profile->subscriptionIds = $participantOf;
            } elseif (is_string($participantOf)) {
                $profile->subscriptionIds = [$participantOf];
            } elseif (is_null($participantOf)) {
                $profile->subscriptionIds = [];
            } else {
                throw new BadRequestException("Wrong data type provided for OAuth claim 'participant_of'. Expected string|array|null. Provided: " . gettype($participantOf));
            }
        } else {
            $profile->subscriptionIds = []; // clear subscriptions
        }

        // Organization information
        if (isset($data['company_id']) && !is_null($data['company_id'])) {
            $profile->organizationId = "idp:ketenstandaard:{$data['company_id']}";
            $profile->organizationName = $data['company_name'];
        }

        return $profile;
    }
}
