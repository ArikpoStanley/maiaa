# Meeting Rooms Microservice

Meeting rooms microservice Testing...

## Getting Started

## Prerequisites

To run this project, you must have Docker and Docker Compose installed. Follow the instructions on the official Docker website to download and install them on your machine:

- [Install Docker](https://docs.docker.com/get-docker/)
- [Install Docker Compose](https://docs.docker.com/compose/install/)

### Cloning the Repository

1. **Clone the Repository:**

Open your terminal and run the following command to clone the repository:

```sh
git clone https://github.com/maiaaIO/meeting-rooms-microservice.git
```

## Change to the Development Branch

```sh
cd meeting-rooms-microservice
```

```sh
git checkout development
```

## Setting Up Docker

### Build and Start the Docker Containers

Make sure you are in the root directory of the project where the `docker-compose.yml` file is located, then run:

```sh
docker-compose up -d --build
 ```

This command will build and start the Docker containers for the meeting rooms service and the PostgreSQL database.

## Verify the Services:

Once the services are up and running, you can verify them by checking the logs:

```sh
docker-compose logs -f
 ```

You should see logs indicating that the PostgreSQL database and the meeting rooms service are running.

## Project Structure

Folder structure is based on NestJS guides and we have subfolder inside src for each standalone feature.

Here is the starting point of the folder structure. Please note that it might have changed, but the fundamental folder structure remains the same:

```sh
meeting-rooms-microservice
├── Dockerfile
├── README.md
├── docker-compose.yml
├── package.json
├── src
├── test
└── workflows
    └── ci-meeting-rooms.yml
```

## Running the Project

Once the Docker containers are running, you can make a GET request to access the meeting rooms service at:

```sh
http://localhost:3001/api/v1/meeting-rooms
```
You can also use curl to make the GET request from your terminal:

```sh
curl -X GET http://localhost:3001/api/v1/meeting-rooms
```

## To commit code changes with best practice

Take a quick look at Conventional Commits specification at https://www.conventionalcommits.org/en/v1.0.0/#summary



## Happy coding😊



