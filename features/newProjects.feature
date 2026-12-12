Feature: Magicbricks New Projects and Contact Details

  Background:
    Given user opens the Magicbricks website
    When user goes to the New Projects page
    And user selects Mumbai as the city

  @FunctionalTesting @TC_01 @Positive
  Scenario: Apply multiple project filters
    When user sets budget from 15 Lac to 40 Lac
    And user selects 1 BHK filter
    And user selects possession within 2 years
    Then project listings should match all selected filters

  @FunctionalTesting @TC_02 @Positive @SubmitContact
  Scenario: Submit contact form with valid details
    When user opens a project details page
    And user submits contact form with valid details
    Then contact request should be submitted successfully

  @FunctionalTesting @TC_03 @Negative
  Scenario: Verify contact form validation with invalid email
    When user opens a project details page
    And user enters valid contact details with an invalid email
    And user submits the contact form
    Then email validation message should be displayed
    But contact request should not be submitted

  @FunctionalTesting @TC_04 @Negative
  Scenario: Apply restrictive filter combination
    When user applies a restrictive filter combination
    Then directory should show no exact matching project count

  @FunctionalTesting @TC_05 @Parameterized
  Scenario Outline: Verify BHK filter options
    When user selects "<bhk>" configuration
    Then project listings should show "<bhk>" configuration

    Examples:
      | bhk   |
      | 1 BHK |
      | 2 BHK |
      | 3 BHK |

  @FunctionalTesting @TC_06 @Negative @DataDriven
  Scenario: Validate contact form with invalid JSON data
    When user opens a project details page
    Then contact form should validate all invalid datasets from JSON
