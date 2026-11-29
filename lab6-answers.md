# Lab 6 - my answers

Name: Kephar Kanyua

1. PHP checks the browser-submitted delivery values again because the browser is only a convenience and can be bypassed by disabling JavaScript or sending a request directly. Server-side validation protects the database and ensures that bad member numbers, dates, sessions and litres are not accepted.

2. In the prepared insert, `issd` means `i` for an integer farmer ID, `s` for the date string, `s` for the session string, and `d` for the decimal litres value. The values are sent in the same order as the SQL question marks.

3. Edit is a link because it only opens the existing delivery page and does not change data. Delete is a POST form because it removes data and should not be triggered accidentally by search engines or ordinary link navigation.

4. The SQL injection text is passed as the `date` value through `mysqli_stmt_bind_param`, so it is not joined into the SQL text. The prepared statement searches for that exact value and returns no deliveries instead of running it as SQL logic.
