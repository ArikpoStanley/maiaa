## Create booking request

`
{
    "meetingRoomId": " 001e3d79-8b96-4146-a3cd-e3a325c8951a",
    "commentsAndRequestForEvent": "Please arrange seating for 20 people.",
    "bookingRquestItems": [
        {
            "guests": 10,
            "day": "2025-04-01",
            "startTime": "9am",
            "endTime": "5pm",
            "eventType": "photoShoot",
            "pricingPlanId": "9757bfdf-e077-499f-9a11-af293794044e",
            "pricingPlanConfiguration": {},
            "commentsAndSpecialRequests": "Need a projector and whiteboard.",
            "addOns": [
                {
                    "id": "51a7a9ce-650a-4cb7-9498-0dd183355a8e",
                    "config": {"count": 2}
                },
                {
                    "id": "f4f881d1-20dc-4381-9559-69b706acac0f",
                    "config": {"count": 3}
                }
            ]
        },
        {
            "guests": 12,
            "day": "2025-04-02",
            "startTime": "9am",
            "endTime": "5pm",
            "eventType": "offsite",
            "pricingPlanId": "9757bfdf-e077-499f-9a11-af293794044e",
            "pricingPlanConfiguration": {},
            "commentsAndSpecialRequests": "Arrange for interactive session.",
            "addOns": [
                {
                    "id": "51a7a9ce-650a-4cb7-9498-0dd183355a8e",
                    "config": {"count": 2}
                },
                {
                    "id": "f4f881d1-20dc-4381-9559-69b706acac0f",
                    "config": {"count": 4}
                }
            ]
        },
        {
            "guests": 8,
            "day": "2025-04-03",
            "startTime": "1pm",
            "endTime": "5pm",
            "eventType": "exhibition",
            "pricingPlanId": "9757bfdf-e077-499f-9a11-af293794044e",
            "pricingPlanConfiguration": {},
            "commentsAndSpecialRequests": "Afternoon session only.",
            "addOns": []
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


## VENDOR APPROVE BOOKING REQUEST

`
{
    "vendorApproval": true
}
`


## VENDOR REJECT BOOKING REQUEST

`
{
    "vendorApproval": false
}
`