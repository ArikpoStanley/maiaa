## Create booking request

`
    {
    "meetingRoomId": "room-12345",
    "commentsAndRequestForEvent": "Please arrange seating for 20 people.",
    "bookingRquestItems": [
        {
        "guests": 10,
        "day": "2025-04-01",
        "startTime": "9am",
        "endTime": "5pm",
        "eventType": "Conference",
        "pricingPlanId": "plan-67890",
        "pricingPlanConfiguration": {},
        "commentsAndSpecialRequests": "Need a projector and whiteboard.",
        "addOns": [
            {
            "id": "coffee",
            "config": {"count": 2}
            },
            {
            "id": "morning-breakfast",
            "config": {"count": 1}
            },
            {
            "id": "fruit",
            "config": {"count": 3}
            }
        ]
        },
        {
        "guests": 12,
        "day": "2025-04-02",
        "startTime": "9am",
        "endTime": "5pm",
        "eventType": "Workshop",
        "pricingPlanId": "plan-67891",
        "pricingPlanConfiguration": {},
        "commentsAndSpecialRequests": "Arrange for interactive session.",
        "addOns": [
            {
            "id": "big-breakfast",
            "config": {"count": 2}
            },
            {
            "id": "coffee",
            "config": {"count": 3}
            },
            {
            "id": "fruit",
            "config": {"count": 1}
            }
        ]
        },
        {
        "guests": 8,
        "day": "2025-04-03",
        "startTime": "1pm",
        "endTime": "5pm",
        "eventType": "Meeting",
        "pricingPlanId": "plan-67892",
        "pricingPlanConfiguration": {},
        "commentsAndSpecialRequests": "Afternoon session only.",
        "addOns": [
            {
            "id": "morning-breakfast",
            "addonPricingPlan": "standard",
            "config": {"count": 1}
            },
            {
            "id": "big-breakfast",
            "addonPricingPlan": "premium",
            "config": {"count": 2}
            },
            {
            "id": "coffee",
            "addonPricingPlan": "standard",
            "config": {"count": 1}
            }
        ]
        }
    ],
    "additionalInformation": {
        "comanyName": "TechCorp Ltd.",
        "contactNumber": "+1234567890",
        "isBookingForSomeoneElse": true,
        "bookerInfo": {
        "firstName": "John",
        "lastName": "Doe",
        "company": "TechCorp Ltd.",
        "phoneNumber": "+1234567890",
        "email": "john.doe@example.com"
        }
    }
    }
`


## Other will be added (for each state)