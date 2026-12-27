@REQ-1 @road-user
Feature: See incidents on the map
  A road user sees where incidents are, and reads what others reported.

  @REQ-1.1
  Rule: Each reported incident is a dot at its position

    @REQ-1.1.1
    Example: Two incidents give two dots
      Given an "Accident" is reported at "Carl Berners plass"
      And "Roadworks" is reported at "Majorstuen"
      When Kari opens the map
      Then she sees a dot for "Accident" at "Carl Berners plass"
      And she sees a dot for "Roadworks" at "Majorstuen"

    @REQ-1.1.2
    Example: No incidents
      Given no incidents are reported
      When Kari opens the map
      Then she sees the map with no dots

  @REQ-1.2
  Rule: A dot opens the report

    @REQ-1.2.1
    Example: Kari reads a report
      Given an "Accident" is reported at "Carl Berners plass" with the description "Two cars, left lane closed"
      And Kari has the map open
      When she selects the dot at "Carl Berners plass"
      Then she sees the type "Accident"
      And she sees the description "Two cars, left lane closed"
      And she sees when it was reported

  @REQ-1.3
  Rule: The list shows all reports, with the newest first

    @REQ-1.3.1
    Example: Two reports in the list
      Given an "Accident" is reported at "Carl Berners plass"
      And "Roadworks" is reported at "Majorstuen"
      When Kari opens the list of reports
      Then she sees "Roadworks" above "Accident" in the list

    @REQ-1.3.2
    Example: Kari opens a report from the list
      Given an "Accident" is reported at "Carl Berners plass" with the description "Two cars, left lane closed"
      And Kari has the list of reports open
      When she selects "Two cars, left lane closed" in the list
      Then she sees the map
      And she sees the description "Two cars, left lane closed"

  @REQ-1.4
  Rule: The front page shows how many incidents are reported

    @REQ-1.4.1
    Example: Two incidents are reported
      Given an "Accident" is reported at "Carl Berners plass"
      And "Roadworks" is reported at "Majorstuen"
      When Kari opens the front page
      Then she sees "2 traffic incidents"
