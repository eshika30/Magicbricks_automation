@PropertyRequirement
Feature: Property Requirement

  Background:
    Given user is on the property requirement page

  @FunctionalTesting @TC_04_01 @Positive
  Scenario: Fill property requirement for buying a flat
    When user selects Buy
    And user selects property type, budget, and bedroom
    And user enters city and locality
    And user accepts terms and conditions
    Then property requirement form should be ready to submit

  @FunctionalTesting @TC_04_02 @Negative
  Scenario: Submit property requirement without mandatory fields
    When user clicks Share Your Requirement without filling details
    Then property requirement should not be submitted

  @FunctionalTesting @TC_04_03 @Positive
  Scenario: Fill property requirement for renting a flat
    When user selects Rent
    And user selects property type, budget, and bedroom
    And user enters city and locality
    And user accepts terms and conditions
    Then property requirement form should be ready to submit

  @FunctionalTesting @TC_04_04 @Negative
  Scenario: Enter invalid contact details
    When user fills the property requirement details
    And user enters an invalid email or mobile number
    Then the form should display validation messages

  @FunctionalTesting @TC_04_05 @Functional
  Scenario: Select alert frequency for property updates
    When user selects property requirement details
    And user selects an alert frequency
    Then the selected alert frequency should be displayed
