# communication-service Testing CI

It is a service that handles:
    - `chat feature` (instant messaging feature)
    - `user notifications feature`
    - `email features such as:`
      - transactional emails
      - marketing emails

## Functional requirements

### OUT OF SCOPE features

- `media file uploads as messages`
- `chat history` `encription at rest`
- message reaction
- stickers and other cool stuf from popular from messaging platforms
- `online presence of people for chating`
- `user-related in-memory cache invalidation` based on changes of IDMS service (IDMS should emit event stream before this can be implemented)

### Chat feature

- chat management features:
  1. create new chat with name and list of participants
  2. add new members to specific chat
  3. remove members from specific chat
  4. archive specific chat (deleting specific chat from user point of view)

- chating features:
  1. send new message to chat
  2. receive new messages for specific chat (message which user saw earlier should be marked as seen)
  3. search chat
  4. see full chat history

### Email features

1. sync target user groups with mailchimp platform by adding newly registered users
2. send transactional emails to specific user group (one or N users) when requested by meeting-rooms-microsevice
3. send marketing emails if we not utilize marketing-email platform like malichimp

### User notification feature

1. create new general notification for group of users (group can have from one user to all users on platform) by admin
2. archive specific general notification
3. delete archived general notification after N days
4. automaticaly create new unreaded-messages notification for user
5. mark notification as read by user


## Assumptions

- maximum number of chat group member is 10
- maximum message lenght is 100000 characters
- `chat history will not be as long` as on whatsapp, facebook and other platforms. Let's assume it will be no longer then 100 messages

- `only recent chats` `need to be in message queueing/message streams` since `old chats are stored in database`


- `chat management` data should `be stored in relation database` and `loaded in-memory-cache`
- `chat history (messages, last read message by user)` should be stored in key-value database, but since we assumed that `message count will be less then 100` we can put this `data into relation database`


- `email features related data` are mostly passed in request then putted in queue for processing. `After processing` there is `no need to store any data related to email features`
- `notification related` should be `stored pernamenly in relation database` and archived/delited after N days/years


## System architecture

The `communication service` will be a `heavy-write`, `data-intensive application`, so it will utilize different `asynchronous queuing and message streaming patterns` to handle this.
`Communication service` will have `cron jobs` which will `process data from different queues and message streams` and `store that data into postgresql database` for `history`, `archive`, `search` features

`queue provider/implementation` should `be out side communication service (communication service will use it as client)` so we can have `multiple instances of communication service` and `valid event stream`

`Communucation service` will utilze `heavily caching` in order improve performance for chating features
    - caching in-memory idms responses
    - caching in-memory 

`Communication service` `chat feature` will utilize `webSockets communication protocoll` in `combination queues` to `handle traffics`



- for `queue` we will use `AWS SQS`
- for `event stream platform` we will use `AWS Kinesis`
- for `relation database` we will use `PostgreSQL`


## Data Modeling (`TODO`)

- how to model message ids so that we have order relation between messages in one message stream when??? is there UUID with timestamp, do we need ID-generator service for messages or we can` rely on AWS Kinesis`

- how to know which is last read message per user per chat? can we move this responsibility to front-end since on different devices user will have different last_read_message


## `InProgress`

- implement config module
- implement function in idms-module

- implement websocket and message streaming platform for chating functionalities
  - perform chat massage persistance on interval from streaming platform to database

- create shared modules:
  - `idms module` which will communicate with idms-service to verify JWTs and fetch user-data when needed
  - `database module` (with general configuration and transactional support)
  - web-socket module
  - `queuee module` which will be used for queueing
  - `caching module`
    - in-memory caching to improve performance for different


- `perform data modeling` to support all functional requirements
  - event data modeling
  - persistent data modeling

- implement logging
- implement rate limitting
- implement health controller
