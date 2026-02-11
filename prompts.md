Route → Controller → Service → Model → Database

Route: Handles the incoming HTTP requests and routes them to the appropriate controller.
Controller: Processes the request, calls the service layer, and returns the response.
Service: Contains the business logic and handles the data flow into and out of the model.
Model: Represents the data structure and provides methods for interacting with the database.
Database: Stores and retrieves data from the database.