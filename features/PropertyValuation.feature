@FunctionalTesting @PropertyValuation @DataDriven
Feature: Property Valuation

  Background:
    Given I navigate to the Magicbricks Property Valuation page

  @TC_02_01 @Positive
  Scenario: Verify property valuation with valid property details
    When I enter valid property details using Excel test data
    And I click on Get Estimate
    Then I should see the estimated property value

  @TC_02_02 @Positive
  Scenario: Verify property valuation with different property configurations
    When I enter multiple property configurations using Excel test data
    And I click on Get Estimate for each dataset
    Then I should see the expected valuation result for each dataset

  @TC_02_03 @Negative
  Scenario: Verify no-data message for unavailable property valuation
    When I enter property details for a project without valuation data
    And I click on Get Estimate
    Then I should see the no-data message

  @TC_02_04 @Negative
  Scenario: Verify mandatory field validation when property details are missing
    When I leave mandatory property details empty
    And I click on Get Estimate
    Then I should see the appropriate validation message
