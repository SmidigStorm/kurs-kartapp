@REQ-1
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
