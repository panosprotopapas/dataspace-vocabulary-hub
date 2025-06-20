<?php

use Ampersand\AmpersandApp;
use Ampersand\Frontend\MenuItemRegistry;
use Ampersand\Frontend\MenuType;

/** @var \Ampersand\AmpersandApp $ampersandApp */
global $ampersandApp;

/**
 * @phan-closure-scope \Ampersand\AmpersandApp
 */
$ampersandApp->registerInitClosure(function () {
    /** @var \Ampersand\Model $model */
    $model = $this->getModel();

    $model->getConceptByLabel('Element')->setAllAtomsQuery('ElementPath', file_get_contents(__DIR__ . '/sql/ElementPath-allAtomsQuery.sql'));
    $model->getConceptByLabel('Artefact')->setAllAtomsQuery('Artefact', file_get_contents(__DIR__ . '/sql/Artefact-allAtomsQuery.sql'));
    $model->getView('ElementPath')->getSegment('path')->setQuery(file_get_contents(__DIR__ . '/sql/ElementPath-path.sql'));
    $model->getView('ElementPathWithoutNs')->getSegment('path')->setQuery(file_get_contents(__DIR__ . '/sql/ElementPathWithoutNs-path.sql'));
    $model->getView('Artefact')->getSegment('name')->setQuery(file_get_contents(__DIR__ . '/sql/Artefact-name.sql'));
    $model->getInterface('TreeViewTree')->getIfcObject()->setQuery(file_get_contents(__DIR__ . '/sql/Interface-TreeViewTree.sql')); // @phan-suppress-current-line PhanUndeclaredMethod
    $model->getInterface('MessageSpecificationData')->getIfcObject()->getSubinterface('elements')->setQuery(file_get_contents(__DIR__ . '/sql/Ifc-MessageSpecificationData-elements.sql')); // @phan-suppress-current-line PhanUndeclaredMethod
    $model->getInterface('Edit_32_element')->getIfcObject()->getSubinterface('Mappings')->getSubinterface('Target_32_element')->getSubinterface('selectFrom')->setQuery(file_get_contents(__DIR__ . '/sql/Ifc-EditElement-mapping-selectFrom.sql')); // @phan-suppress-current-line PhanUndeclaredMethod
    $crIfc = $model->getInterfaceByLabel('Issues')->getIfcObject();
    $crIfc->getSubinterfaceByLabel('all')->setQuery(file_get_contents(__DIR__ . '/sql/Ifc-Issues-all.sql')); // @phan-suppress-current-line PhanUndeclaredMethod
    $crIfc->getSubinterfaceByLabel('myOrg')->setQuery(file_get_contents(__DIR__ . '/sql/Ifc-Issues-myOrg.sql')); // @phan-suppress-current-line PhanUndeclaredMethod
    // FIXME Check if there are places to inject the new JsonSchemaSpec.
});

MenuItemRegistry::addMenuItem(
    MenuType::ROLE,
    'app/project/role-menu-my-account.html',
    function (AmpersandApp $app) {
        return true;
    }
);
