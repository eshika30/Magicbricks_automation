@PropertyValuation @DataDriven
Feature: Property Valuation

  Background:
    Given user is on the property valuation page

  @FunctionalTesting @TC_02_01 @Positive
  Scenario: Check property valuation data sets from Excel
    When user submits each Excel property configuration for "TC_02_01"
    Then each configuration should match its expected result
