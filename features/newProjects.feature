@FunctionalTesting
Feature: Magicbricks New Projects and Contact Details

  Background:
    Given the user opens the Magicbricks website
    When the user navigates to the New Projects directory
    And the user selects Mumbai as the city

  @TC_01 @Positive
  Scenario: Apply multiple project filters
    When the user applies a minimum budget of 15 Lac and maximum budget of 40 Lac
    And the user applies the 1 BHK filter
    And the user applies the possession filter within 2 years
    Then the project listings should satisfy all the selected filters

  @TC_02 @Positive @SubmitContact
  Scenario: Submit contact form with valid details
    When the user opens a project details page
    And the user submits the contact form using valid test data
    Then the contact request should be submitted successfully

  @TC_03 @Negative @ContactDetails
  Scenario: Verify contact form validation with invalid email
    When the user opens a project details page
    And the user enters valid contact details with an invalid email address
    And the user submits the contact form
    Then the application should display email validation
    But the contact request should not be submitted successfully

  @TC_04 @Negative
  Scenario: Apply restrictive filter combination
    When the user applies a restrictive filter combination with no exact matches
    Then the directory should reflect that no exact matching project count is available

  @TC_05 @Parameterized
  Scenario Outline: Verify BHK filter options
    When the user selects "<bhk>" configuration
    Then the project listings should reflect "<bhk>" configuration

    Examples:
      | bhk   |
      | 1 BHK |
      | 2 BHK |
      | 3 BHK |

  @TC_06 @DataDriven @Negative
  Scenario: Validate contact form with invalid JSON data
    When the user opens a project details page
    Then the contact form should validate all invalid datasets from JSON test data
