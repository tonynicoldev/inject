# SQL injection demo
This demo shows how dangerous basic web sites can be if care isn't taken

The demo creates a basic 3-tier website that looks ok on the surface but is then subjected so some basic and catastrophic SQL injection attacks
This is not a security module so not much is covered, but I've added some extra queries that do real damage to the database in the .rest file

## Start the RDMS
** Need the mysql service running or start a container with
docker run -d -p 4001:3306 --name mysql  -e MYSQL_ROOT_PASSWORD=admin -e MYSQL_USER=admin -e MYSQL_PASSWORD=admin -e MYSQL_DATABASE=basic mysql:8.4.8

## Start the app
Run app.js in the debugger or use node app.js at the terminal
Launch the browser and access localhost:3000 to get the web page

## Unsafe endpoint
This is called from the web page or you can call it directly at GET localhost:3000/name

## Safe endpoint
This is the protected endpoint GET localhost:/3000/name-safe
You can try the SQL injection by modifying the .rest urls or change the endpoint in the code and paste the injection strings into the web page to validate that they no longer work

## Executing the attacks
Either paste the injection string directly into the web page in either of the nae fields such as `' OR 1=1;  -- `

Or, call the API directly and use the urls in the .rest file

## Uploading files
I use this same example to demonstrate how to upload a file and body data using **enctype="multipart/form-data"**

This has nothing to do with SQL injection but me reusing a demo app to demonstrate this feature

The uploaded file should be visible in the /uploads folder if successful