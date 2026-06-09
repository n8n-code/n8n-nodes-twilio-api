import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "List Account",
					"value": "List Account",
					"action": "List Account",
					"description": "Retrieves a collection of Accounts belonging to the account used to make the request",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts.json"
						}
					}
				},
				{
					"name": "Create Account",
					"value": "Create Account",
					"action": "Create Account",
					"description": "Create a new Twilio Subaccount from the account making the request",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts.json"
						}
					}
				},
				{
					"name": "List Address",
					"value": "List Address",
					"action": "List Address",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Addresses.json"
						}
					}
				},
				{
					"name": "Create Address",
					"value": "Create Address",
					"action": "Create Address",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Addresses.json"
						}
					}
				},
				{
					"name": "List Dependent Phone Number",
					"value": "List Dependent Phone Number",
					"action": "List Dependent Phone Number",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Addresses/{{$parameter[\"AddressSid\"]}}/DependentPhoneNumbers.json"
						}
					}
				},
				{
					"name": "Delete Address",
					"value": "Delete Address",
					"action": "Delete Address",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Addresses/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Address",
					"value": "Fetch Address",
					"action": "Fetch Address",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Addresses/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Update Address",
					"value": "Update Address",
					"action": "Update Address",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Addresses/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "List Application",
					"value": "List Application",
					"action": "List Application",
					"description": "Retrieve a list of applications representing an application within the requesting account",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Applications.json"
						}
					}
				},
				{
					"name": "Create Application",
					"value": "Create Application",
					"action": "Create Application",
					"description": "Create a new application within your account",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Applications.json"
						}
					}
				},
				{
					"name": "Delete Application",
					"value": "Delete Application",
					"action": "Delete Application",
					"description": "Delete the application by the specified application sid",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Applications/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Application",
					"value": "Fetch Application",
					"action": "Fetch Application",
					"description": "Fetch the application specified by the provided sid",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Applications/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Update Application",
					"value": "Update Application",
					"action": "Update Application",
					"description": "Updates the application's properties",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Applications/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "List Authorized Connect App",
					"value": "List Authorized Connect App",
					"action": "List Authorized Connect App",
					"description": "Retrieve a list of authorized-connect-apps belonging to the account used to make the request",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/AuthorizedConnectApps.json"
						}
					}
				},
				{
					"name": "Fetch Authorized Connect App",
					"value": "Fetch Authorized Connect App",
					"action": "Fetch Authorized Connect App",
					"description": "Fetch an instance of an authorized-connect-app",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/AuthorizedConnectApps/{{$parameter[\"ConnectAppSid\"]}}.json"
						}
					}
				},
				{
					"name": "List Available Phone Number Country",
					"value": "List Available Phone Number Country",
					"action": "List Available Phone Number Country",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/AvailablePhoneNumbers.json"
						}
					}
				},
				{
					"name": "Fetch Available Phone Number Country",
					"value": "Fetch Available Phone Number Country",
					"action": "Fetch Available Phone Number Country",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/AvailablePhoneNumbers/{{$parameter[\"CountryCode\"]}}.json"
						}
					}
				},
				{
					"name": "List Available Phone Number Local",
					"value": "List Available Phone Number Local",
					"action": "List Available Phone Number Local",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/AvailablePhoneNumbers/{{$parameter[\"CountryCode\"]}}/Local.json"
						}
					}
				},
				{
					"name": "List Available Phone Number Machine To Machine",
					"value": "List Available Phone Number Machine To Machine",
					"action": "List Available Phone Number Machine To Machine",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/AvailablePhoneNumbers/{{$parameter[\"CountryCode\"]}}/MachineToMachine.json"
						}
					}
				},
				{
					"name": "List Available Phone Number Mobile",
					"value": "List Available Phone Number Mobile",
					"action": "List Available Phone Number Mobile",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/AvailablePhoneNumbers/{{$parameter[\"CountryCode\"]}}/Mobile.json"
						}
					}
				},
				{
					"name": "List Available Phone Number National",
					"value": "List Available Phone Number National",
					"action": "List Available Phone Number National",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/AvailablePhoneNumbers/{{$parameter[\"CountryCode\"]}}/National.json"
						}
					}
				},
				{
					"name": "List Available Phone Number Shared Cost",
					"value": "List Available Phone Number Shared Cost",
					"action": "List Available Phone Number Shared Cost",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/AvailablePhoneNumbers/{{$parameter[\"CountryCode\"]}}/SharedCost.json"
						}
					}
				},
				{
					"name": "List Available Phone Number Toll Free",
					"value": "List Available Phone Number Toll Free",
					"action": "List Available Phone Number Toll Free",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/AvailablePhoneNumbers/{{$parameter[\"CountryCode\"]}}/TollFree.json"
						}
					}
				},
				{
					"name": "List Available Phone Number Voip",
					"value": "List Available Phone Number Voip",
					"action": "List Available Phone Number Voip",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/AvailablePhoneNumbers/{{$parameter[\"CountryCode\"]}}/Voip.json"
						}
					}
				},
				{
					"name": "Fetch Balance",
					"value": "Fetch Balance",
					"action": "Fetch Balance",
					"description": "Fetch the balance for an Account based on Account Sid. Balance changes may not be reflected immediately. Child accounts do not contain balance information",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Balance.json"
						}
					}
				},
				{
					"name": "List Call",
					"value": "List Call",
					"action": "List Call",
					"description": "Retrieves a collection of calls made to and from your account",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Calls.json"
						}
					}
				},
				{
					"name": "Create Call",
					"value": "Create Call",
					"action": "Create Call",
					"description": "Create a new outgoing call to phones, SIP-enabled endpoints or Twilio Client connections",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Calls.json"
						}
					}
				},
				{
					"name": "Create Call Feedback Summary",
					"value": "Create Call Feedback Summary",
					"action": "Create Call Feedback Summary",
					"description": "Create a FeedbackSummary resource for a call",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Calls/FeedbackSummary.json"
						}
					}
				},
				{
					"name": "Delete Call Feedback Summary",
					"value": "Delete Call Feedback Summary",
					"action": "Delete Call Feedback Summary",
					"description": "Delete a FeedbackSummary resource from a call",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Calls/FeedbackSummary/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Call Feedback Summary",
					"value": "Fetch Call Feedback Summary",
					"action": "Fetch Call Feedback Summary",
					"description": "Fetch a FeedbackSummary resource from a call",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Calls/FeedbackSummary/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "List Call Event",
					"value": "List Call Event",
					"action": "List Call Event",
					"description": "Retrieve a list of all events for a call.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Calls/{{$parameter[\"CallSid\"]}}/Events.json"
						}
					}
				},
				{
					"name": "Fetch Call Feedback",
					"value": "Fetch Call Feedback",
					"action": "Fetch Call Feedback",
					"description": "Fetch a Feedback resource from a call",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Calls/{{$parameter[\"CallSid\"]}}/Feedback.json"
						}
					}
				},
				{
					"name": "Update Call Feedback",
					"value": "Update Call Feedback",
					"action": "Update Call Feedback",
					"description": "Update a Feedback resource for a call",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Calls/{{$parameter[\"CallSid\"]}}/Feedback.json"
						}
					}
				},
				{
					"name": "List Call Notification",
					"value": "List Call Notification",
					"action": "List Call Notification",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Calls/{{$parameter[\"CallSid\"]}}/Notifications.json"
						}
					}
				},
				{
					"name": "Fetch Call Notification",
					"value": "Fetch Call Notification",
					"action": "Fetch Call Notification",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Calls/{{$parameter[\"CallSid\"]}}/Notifications/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Create Payments",
					"value": "Create Payments",
					"action": "Create Payments",
					"description": "create an instance of payments. This will start a new payments session",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Calls/{{$parameter[\"CallSid\"]}}/Payments.json"
						}
					}
				},
				{
					"name": "Update Payments",
					"value": "Update Payments",
					"action": "Update Payments",
					"description": "update an instance of payments with different phases of payment flows.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Calls/{{$parameter[\"CallSid\"]}}/Payments/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "List Call Recording",
					"value": "List Call Recording",
					"action": "List Call Recording",
					"description": "Retrieve a list of recordings belonging to the call used to make the request",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Calls/{{$parameter[\"CallSid\"]}}/Recordings.json"
						}
					}
				},
				{
					"name": "Create Call Recording",
					"value": "Create Call Recording",
					"action": "Create Call Recording",
					"description": "Create a recording for the call",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Calls/{{$parameter[\"CallSid\"]}}/Recordings.json"
						}
					}
				},
				{
					"name": "Delete Call Recording",
					"value": "Delete Call Recording",
					"action": "Delete Call Recording",
					"description": "Delete a recording from your account",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Calls/{{$parameter[\"CallSid\"]}}/Recordings/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Call Recording",
					"value": "Fetch Call Recording",
					"action": "Fetch Call Recording",
					"description": "Fetch an instance of a recording for a call",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Calls/{{$parameter[\"CallSid\"]}}/Recordings/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Update Call Recording",
					"value": "Update Call Recording",
					"action": "Update Call Recording",
					"description": "Changes the status of the recording to paused, stopped, or in-progress. Note: Pass `Twilio.CURRENT` instead of recording sid to reference current active recording.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Calls/{{$parameter[\"CallSid\"]}}/Recordings/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Create Siprec",
					"value": "Create Siprec",
					"action": "Create Siprec",
					"description": "Create a Siprec",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Calls/{{$parameter[\"CallSid\"]}}/Siprec.json"
						}
					}
				},
				{
					"name": "Update Siprec",
					"value": "Update Siprec",
					"action": "Update Siprec",
					"description": "Stop a Siprec using either the SID of the Siprec resource or the `name` used when creating the resource",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Calls/{{$parameter[\"CallSid\"]}}/Siprec/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Create Stream",
					"value": "Create Stream",
					"action": "Create Stream",
					"description": "Create a Stream",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Calls/{{$parameter[\"CallSid\"]}}/Streams.json"
						}
					}
				},
				{
					"name": "Update Stream",
					"value": "Update Stream",
					"action": "Update Stream",
					"description": "Stop a Stream using either the SID of the Stream resource or the `name` used when creating the resource",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Calls/{{$parameter[\"CallSid\"]}}/Streams/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Create User Defined Message Subscription",
					"value": "Create User Defined Message Subscription",
					"action": "Create User Defined Message Subscription",
					"description": "Subscribe to User Defined Messages for a given Call SID.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Calls/{{$parameter[\"CallSid\"]}}/UserDefinedMessageSubscriptions.json"
						}
					}
				},
				{
					"name": "Delete User Defined Message Subscription",
					"value": "Delete User Defined Message Subscription",
					"action": "Delete User Defined Message Subscription",
					"description": "Delete a specific User Defined Message Subscription.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Calls/{{$parameter[\"CallSid\"]}}/UserDefinedMessageSubscriptions/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Create User Defined Message",
					"value": "Create User Defined Message",
					"action": "Create User Defined Message",
					"description": "Create a new User Defined Message for the given Call SID.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Calls/{{$parameter[\"CallSid\"]}}/UserDefinedMessages.json"
						}
					}
				},
				{
					"name": "Delete Call",
					"value": "Delete Call",
					"action": "Delete Call",
					"description": "Delete a Call record from your account. Once the record is deleted, it will no longer appear in the API and Account Portal logs.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Calls/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Call",
					"value": "Fetch Call",
					"action": "Fetch Call",
					"description": "Fetch the call specified by the provided Call SID",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Calls/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Update Call",
					"value": "Update Call",
					"action": "Update Call",
					"description": "Initiates a call redirect or terminates a call",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Calls/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "List Conference",
					"value": "List Conference",
					"action": "List Conference",
					"description": "Retrieve a list of conferences belonging to the account used to make the request",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Conferences.json"
						}
					}
				},
				{
					"name": "List Participant",
					"value": "List Participant",
					"action": "List Participant",
					"description": "Retrieve a list of participants belonging to the account used to make the request",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Conferences/{{$parameter[\"ConferenceSid\"]}}/Participants.json"
						}
					}
				},
				{
					"name": "Create Participant",
					"value": "Create Participant",
					"action": "Create Participant",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Conferences/{{$parameter[\"ConferenceSid\"]}}/Participants.json"
						}
					}
				},
				{
					"name": "Delete Participant",
					"value": "Delete Participant",
					"action": "Delete Participant",
					"description": "Kick a participant from a given conference",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Conferences/{{$parameter[\"ConferenceSid\"]}}/Participants/{{$parameter[\"CallSid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Participant",
					"value": "Fetch Participant",
					"action": "Fetch Participant",
					"description": "Fetch an instance of a participant",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Conferences/{{$parameter[\"ConferenceSid\"]}}/Participants/{{$parameter[\"CallSid\"]}}.json"
						}
					}
				},
				{
					"name": "Update Participant",
					"value": "Update Participant",
					"action": "Update Participant",
					"description": "Update the properties of the participant",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Conferences/{{$parameter[\"ConferenceSid\"]}}/Participants/{{$parameter[\"CallSid\"]}}.json"
						}
					}
				},
				{
					"name": "List Conference Recording",
					"value": "List Conference Recording",
					"action": "List Conference Recording",
					"description": "Retrieve a list of recordings belonging to the call used to make the request",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Conferences/{{$parameter[\"ConferenceSid\"]}}/Recordings.json"
						}
					}
				},
				{
					"name": "Delete Conference Recording",
					"value": "Delete Conference Recording",
					"action": "Delete Conference Recording",
					"description": "Delete a recording from your account",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Conferences/{{$parameter[\"ConferenceSid\"]}}/Recordings/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Conference Recording",
					"value": "Fetch Conference Recording",
					"action": "Fetch Conference Recording",
					"description": "Fetch an instance of a recording for a call",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Conferences/{{$parameter[\"ConferenceSid\"]}}/Recordings/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Update Conference Recording",
					"value": "Update Conference Recording",
					"action": "Update Conference Recording",
					"description": "Changes the status of the recording to paused, stopped, or in-progress. Note: To use `Twilio.CURRENT`, pass it as recording sid.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Conferences/{{$parameter[\"ConferenceSid\"]}}/Recordings/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Conference",
					"value": "Fetch Conference",
					"action": "Fetch Conference",
					"description": "Fetch an instance of a conference",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Conferences/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Update Conference",
					"value": "Update Conference",
					"action": "Update Conference",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Conferences/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "List Connect App",
					"value": "List Connect App",
					"action": "List Connect App",
					"description": "Retrieve a list of connect-apps belonging to the account used to make the request",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/ConnectApps.json"
						}
					}
				},
				{
					"name": "Delete Connect App",
					"value": "Delete Connect App",
					"action": "Delete Connect App",
					"description": "Delete an instance of a connect-app",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/ConnectApps/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Connect App",
					"value": "Fetch Connect App",
					"action": "Fetch Connect App",
					"description": "Fetch an instance of a connect-app",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/ConnectApps/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Update Connect App",
					"value": "Update Connect App",
					"action": "Update Connect App",
					"description": "Update a connect-app with the specified parameters",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/ConnectApps/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "List Incoming Phone Number",
					"value": "List Incoming Phone Number",
					"action": "List Incoming Phone Number",
					"description": "Retrieve a list of incoming-phone-numbers belonging to the account used to make the request.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/IncomingPhoneNumbers.json"
						}
					}
				},
				{
					"name": "Create Incoming Phone Number",
					"value": "Create Incoming Phone Number",
					"action": "Create Incoming Phone Number",
					"description": "Purchase a phone-number for the account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/IncomingPhoneNumbers.json"
						}
					}
				},
				{
					"name": "List Incoming Phone Number Local",
					"value": "List Incoming Phone Number Local",
					"action": "List Incoming Phone Number Local",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/IncomingPhoneNumbers/Local.json"
						}
					}
				},
				{
					"name": "Create Incoming Phone Number Local",
					"value": "Create Incoming Phone Number Local",
					"action": "Create Incoming Phone Number Local",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/IncomingPhoneNumbers/Local.json"
						}
					}
				},
				{
					"name": "List Incoming Phone Number Mobile",
					"value": "List Incoming Phone Number Mobile",
					"action": "List Incoming Phone Number Mobile",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/IncomingPhoneNumbers/Mobile.json"
						}
					}
				},
				{
					"name": "Create Incoming Phone Number Mobile",
					"value": "Create Incoming Phone Number Mobile",
					"action": "Create Incoming Phone Number Mobile",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/IncomingPhoneNumbers/Mobile.json"
						}
					}
				},
				{
					"name": "List Incoming Phone Number Toll Free",
					"value": "List Incoming Phone Number Toll Free",
					"action": "List Incoming Phone Number Toll Free",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/IncomingPhoneNumbers/TollFree.json"
						}
					}
				},
				{
					"name": "Create Incoming Phone Number Toll Free",
					"value": "Create Incoming Phone Number Toll Free",
					"action": "Create Incoming Phone Number Toll Free",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/IncomingPhoneNumbers/TollFree.json"
						}
					}
				},
				{
					"name": "List Incoming Phone Number Assigned Add On",
					"value": "List Incoming Phone Number Assigned Add On",
					"action": "List Incoming Phone Number Assigned Add On",
					"description": "Retrieve a list of Add-on installations currently assigned to this Number.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/IncomingPhoneNumbers/{{$parameter[\"ResourceSid\"]}}/AssignedAddOns.json"
						}
					}
				},
				{
					"name": "Create Incoming Phone Number Assigned Add On",
					"value": "Create Incoming Phone Number Assigned Add On",
					"action": "Create Incoming Phone Number Assigned Add On",
					"description": "Assign an Add-on installation to the Number specified.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/IncomingPhoneNumbers/{{$parameter[\"ResourceSid\"]}}/AssignedAddOns.json"
						}
					}
				},
				{
					"name": "List Incoming Phone Number Assigned Add On Extension",
					"value": "List Incoming Phone Number Assigned Add On Extension",
					"action": "List Incoming Phone Number Assigned Add On Extension",
					"description": "Retrieve a list of Extensions for the Assigned Add-on.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/IncomingPhoneNumbers/{{$parameter[\"ResourceSid\"]}}/AssignedAddOns/{{$parameter[\"AssignedAddOnSid\"]}}/Extensions.json"
						}
					}
				},
				{
					"name": "Fetch Incoming Phone Number Assigned Add On Extension",
					"value": "Fetch Incoming Phone Number Assigned Add On Extension",
					"action": "Fetch Incoming Phone Number Assigned Add On Extension",
					"description": "Fetch an instance of an Extension for the Assigned Add-on.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/IncomingPhoneNumbers/{{$parameter[\"ResourceSid\"]}}/AssignedAddOns/{{$parameter[\"AssignedAddOnSid\"]}}/Extensions/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Delete Incoming Phone Number Assigned Add On",
					"value": "Delete Incoming Phone Number Assigned Add On",
					"action": "Delete Incoming Phone Number Assigned Add On",
					"description": "Remove the assignment of an Add-on installation from the Number specified.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/IncomingPhoneNumbers/{{$parameter[\"ResourceSid\"]}}/AssignedAddOns/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Incoming Phone Number Assigned Add On",
					"value": "Fetch Incoming Phone Number Assigned Add On",
					"action": "Fetch Incoming Phone Number Assigned Add On",
					"description": "Fetch an instance of an Add-on installation currently assigned to this Number.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/IncomingPhoneNumbers/{{$parameter[\"ResourceSid\"]}}/AssignedAddOns/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Delete Incoming Phone Number",
					"value": "Delete Incoming Phone Number",
					"action": "Delete Incoming Phone Number",
					"description": "Delete a phone-numbers belonging to the account used to make the request.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/IncomingPhoneNumbers/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Incoming Phone Number",
					"value": "Fetch Incoming Phone Number",
					"action": "Fetch Incoming Phone Number",
					"description": "Fetch an incoming-phone-number belonging to the account used to make the request.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/IncomingPhoneNumbers/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Update Incoming Phone Number",
					"value": "Update Incoming Phone Number",
					"action": "Update Incoming Phone Number",
					"description": "Update an incoming-phone-number instance.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/IncomingPhoneNumbers/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "List Key",
					"value": "List Key",
					"action": "List Key",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Keys.json"
						}
					}
				},
				{
					"name": "Create New Key",
					"value": "Create New Key",
					"action": "Create New Key",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Keys.json"
						}
					}
				},
				{
					"name": "Delete Key",
					"value": "Delete Key",
					"action": "Delete Key",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Keys/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Key",
					"value": "Fetch Key",
					"action": "Fetch Key",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Keys/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Update Key",
					"value": "Update Key",
					"action": "Update Key",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Keys/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "List Message",
					"value": "List Message",
					"action": "List Message",
					"description": "Retrieve a list of messages belonging to the account used to make the request",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Messages.json"
						}
					}
				},
				{
					"name": "Create Message",
					"value": "Create Message",
					"action": "Create Message",
					"description": "Send a message from the account used to make the request",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Messages.json"
						}
					}
				},
				{
					"name": "Create Message Feedback",
					"value": "Create Message Feedback",
					"action": "Create Message Feedback",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Messages/{{$parameter[\"MessageSid\"]}}/Feedback.json"
						}
					}
				},
				{
					"name": "List Media",
					"value": "List Media",
					"action": "List Media",
					"description": "Retrieve a list of Media resources belonging to the account used to make the request",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Messages/{{$parameter[\"MessageSid\"]}}/Media.json"
						}
					}
				},
				{
					"name": "Delete Media",
					"value": "Delete Media",
					"action": "Delete Media",
					"description": "Delete media from your account. Once delete, you will no longer be billed",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Messages/{{$parameter[\"MessageSid\"]}}/Media/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Media",
					"value": "Fetch Media",
					"action": "Fetch Media",
					"description": "Fetch a single media instance belonging to the account used to make the request",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Messages/{{$parameter[\"MessageSid\"]}}/Media/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Delete Message",
					"value": "Delete Message",
					"action": "Delete Message",
					"description": "Deletes a message record from your account",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Messages/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Message",
					"value": "Fetch Message",
					"action": "Fetch Message",
					"description": "Fetch a message belonging to the account used to make the request",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Messages/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Update Message",
					"value": "Update Message",
					"action": "Update Message",
					"description": "To redact a message-body from a post-flight message record, post to the message instance resource with an empty body",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Messages/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "List Notification",
					"value": "List Notification",
					"action": "List Notification",
					"description": "Retrieve a list of notifications belonging to the account used to make the request",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Notifications.json"
						}
					}
				},
				{
					"name": "Fetch Notification",
					"value": "Fetch Notification",
					"action": "Fetch Notification",
					"description": "Fetch a notification belonging to the account used to make the request",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Notifications/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "List Outgoing Caller Id",
					"value": "List Outgoing Caller Id",
					"action": "List Outgoing Caller Id",
					"description": "Retrieve a list of outgoing-caller-ids belonging to the account used to make the request",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/OutgoingCallerIds.json"
						}
					}
				},
				{
					"name": "Create Validation Request",
					"value": "Create Validation Request",
					"action": "Create Validation Request",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/OutgoingCallerIds.json"
						}
					}
				},
				{
					"name": "Delete Outgoing Caller Id",
					"value": "Delete Outgoing Caller Id",
					"action": "Delete Outgoing Caller Id",
					"description": "Delete the caller-id specified from the account",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/OutgoingCallerIds/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Outgoing Caller Id",
					"value": "Fetch Outgoing Caller Id",
					"action": "Fetch Outgoing Caller Id",
					"description": "Fetch an outgoing-caller-id belonging to the account used to make the request",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/OutgoingCallerIds/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Update Outgoing Caller Id",
					"value": "Update Outgoing Caller Id",
					"action": "Update Outgoing Caller Id",
					"description": "Updates the caller-id",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/OutgoingCallerIds/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "List Queue",
					"value": "List Queue",
					"action": "List Queue",
					"description": "Retrieve a list of queues belonging to the account used to make the request",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Queues.json"
						}
					}
				},
				{
					"name": "Create Queue",
					"value": "Create Queue",
					"action": "Create Queue",
					"description": "Create a queue",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Queues.json"
						}
					}
				},
				{
					"name": "List Member",
					"value": "List Member",
					"action": "List Member",
					"description": "Retrieve the members of the queue",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Queues/{{$parameter[\"QueueSid\"]}}/Members.json"
						}
					}
				},
				{
					"name": "Fetch Member",
					"value": "Fetch Member",
					"action": "Fetch Member",
					"description": "Fetch a specific member from the queue",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Queues/{{$parameter[\"QueueSid\"]}}/Members/{{$parameter[\"CallSid\"]}}.json"
						}
					}
				},
				{
					"name": "Update Member",
					"value": "Update Member",
					"action": "Update Member",
					"description": "Dequeue a member from a queue and have the member's call begin executing the TwiML document at that URL",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Queues/{{$parameter[\"QueueSid\"]}}/Members/{{$parameter[\"CallSid\"]}}.json"
						}
					}
				},
				{
					"name": "Delete Queue",
					"value": "Delete Queue",
					"action": "Delete Queue",
					"description": "Remove an empty queue",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Queues/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Queue",
					"value": "Fetch Queue",
					"action": "Fetch Queue",
					"description": "Fetch an instance of a queue identified by the QueueSid",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Queues/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Update Queue",
					"value": "Update Queue",
					"action": "Update Queue",
					"description": "Update the queue with the new parameters",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Queues/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "List Recording",
					"value": "List Recording",
					"action": "List Recording",
					"description": "Retrieve a list of recordings belonging to the account used to make the request",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Recordings.json"
						}
					}
				},
				{
					"name": "List Recording Transcription",
					"value": "List Recording Transcription",
					"action": "List Recording Transcription",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Recordings/{{$parameter[\"RecordingSid\"]}}/Transcriptions.json"
						}
					}
				},
				{
					"name": "Delete Recording Transcription",
					"value": "Delete Recording Transcription",
					"action": "Delete Recording Transcription",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Recordings/{{$parameter[\"RecordingSid\"]}}/Transcriptions/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Recording Transcription",
					"value": "Fetch Recording Transcription",
					"action": "Fetch Recording Transcription",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Recordings/{{$parameter[\"RecordingSid\"]}}/Transcriptions/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "List Recording Add On Result",
					"value": "List Recording Add On Result",
					"action": "List Recording Add On Result",
					"description": "Retrieve a list of results belonging to the recording",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Recordings/{{$parameter[\"ReferenceSid\"]}}/AddOnResults.json"
						}
					}
				},
				{
					"name": "List Recording Add On Result Payload",
					"value": "List Recording Add On Result Payload",
					"action": "List Recording Add On Result Payload",
					"description": "Retrieve a list of payloads belonging to the AddOnResult",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Recordings/{{$parameter[\"ReferenceSid\"]}}/AddOnResults/{{$parameter[\"AddOnResultSid\"]}}/Payloads.json"
						}
					}
				},
				{
					"name": "Delete Recording Add On Result Payload",
					"value": "Delete Recording Add On Result Payload",
					"action": "Delete Recording Add On Result Payload",
					"description": "Delete a payload from the result along with all associated Data",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Recordings/{{$parameter[\"ReferenceSid\"]}}/AddOnResults/{{$parameter[\"AddOnResultSid\"]}}/Payloads/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Recording Add On Result Payload",
					"value": "Fetch Recording Add On Result Payload",
					"action": "Fetch Recording Add On Result Payload",
					"description": "Fetch an instance of a result payload",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Recordings/{{$parameter[\"ReferenceSid\"]}}/AddOnResults/{{$parameter[\"AddOnResultSid\"]}}/Payloads/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Delete Recording Add On Result",
					"value": "Delete Recording Add On Result",
					"action": "Delete Recording Add On Result",
					"description": "Delete a result and purge all associated Payloads",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Recordings/{{$parameter[\"ReferenceSid\"]}}/AddOnResults/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Recording Add On Result",
					"value": "Fetch Recording Add On Result",
					"action": "Fetch Recording Add On Result",
					"description": "Fetch an instance of an AddOnResult",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Recordings/{{$parameter[\"ReferenceSid\"]}}/AddOnResults/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Delete Recording",
					"value": "Delete Recording",
					"action": "Delete Recording",
					"description": "Delete a recording from your account",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Recordings/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Recording",
					"value": "Fetch Recording",
					"action": "Fetch Recording",
					"description": "Fetch an instance of a recording",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Recordings/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "List Sip Credential List",
					"value": "List Sip Credential List",
					"action": "List Sip Credential List",
					"description": "Get All Credential Lists",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/CredentialLists.json"
						}
					}
				},
				{
					"name": "Create Sip Credential List",
					"value": "Create Sip Credential List",
					"action": "Create Sip Credential List",
					"description": "Create a Credential List",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/CredentialLists.json"
						}
					}
				},
				{
					"name": "List Sip Credential",
					"value": "List Sip Credential",
					"action": "List Sip Credential",
					"description": "Retrieve a list of credentials.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/CredentialLists/{{$parameter[\"CredentialListSid\"]}}/Credentials.json"
						}
					}
				},
				{
					"name": "Create Sip Credential",
					"value": "Create Sip Credential",
					"action": "Create Sip Credential",
					"description": "Create a new credential resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/CredentialLists/{{$parameter[\"CredentialListSid\"]}}/Credentials.json"
						}
					}
				},
				{
					"name": "Delete Sip Credential",
					"value": "Delete Sip Credential",
					"action": "Delete Sip Credential",
					"description": "Delete a credential resource.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/CredentialLists/{{$parameter[\"CredentialListSid\"]}}/Credentials/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Sip Credential",
					"value": "Fetch Sip Credential",
					"action": "Fetch Sip Credential",
					"description": "Fetch a single credential.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/CredentialLists/{{$parameter[\"CredentialListSid\"]}}/Credentials/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Update Sip Credential",
					"value": "Update Sip Credential",
					"action": "Update Sip Credential",
					"description": "Update a credential resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/CredentialLists/{{$parameter[\"CredentialListSid\"]}}/Credentials/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Delete Sip Credential List",
					"value": "Delete Sip Credential List",
					"action": "Delete Sip Credential List",
					"description": "Delete a Credential List",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/CredentialLists/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Sip Credential List",
					"value": "Fetch Sip Credential List",
					"action": "Fetch Sip Credential List",
					"description": "Get a Credential List",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/CredentialLists/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Update Sip Credential List",
					"value": "Update Sip Credential List",
					"action": "Update Sip Credential List",
					"description": "Update a Credential List",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/CredentialLists/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "List Sip Domain",
					"value": "List Sip Domain",
					"action": "List Sip Domain",
					"description": "Retrieve a list of domains belonging to the account used to make the request",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/Domains.json"
						}
					}
				},
				{
					"name": "Create Sip Domain",
					"value": "Create Sip Domain",
					"action": "Create Sip Domain",
					"description": "Create a new Domain",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/Domains.json"
						}
					}
				},
				{
					"name": "List Sip Auth Calls Credential List Mapping",
					"value": "List Sip Auth Calls Credential List Mapping",
					"action": "List Sip Auth Calls Credential List Mapping",
					"description": "Retrieve a list of credential list mappings belonging to the domain used in the request",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/Domains/{{$parameter[\"DomainSid\"]}}/Auth/Calls/CredentialListMappings.json"
						}
					}
				},
				{
					"name": "Create Sip Auth Calls Credential List Mapping",
					"value": "Create Sip Auth Calls Credential List Mapping",
					"action": "Create Sip Auth Calls Credential List Mapping",
					"description": "Create a new credential list mapping resource",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/Domains/{{$parameter[\"DomainSid\"]}}/Auth/Calls/CredentialListMappings.json"
						}
					}
				},
				{
					"name": "Delete Sip Auth Calls Credential List Mapping",
					"value": "Delete Sip Auth Calls Credential List Mapping",
					"action": "Delete Sip Auth Calls Credential List Mapping",
					"description": "Delete a credential list mapping from the requested domain",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/Domains/{{$parameter[\"DomainSid\"]}}/Auth/Calls/CredentialListMappings/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Sip Auth Calls Credential List Mapping",
					"value": "Fetch Sip Auth Calls Credential List Mapping",
					"action": "Fetch Sip Auth Calls Credential List Mapping",
					"description": "Fetch a specific instance of a credential list mapping",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/Domains/{{$parameter[\"DomainSid\"]}}/Auth/Calls/CredentialListMappings/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "List Sip Auth Calls Ip Access Control List Mapping",
					"value": "List Sip Auth Calls Ip Access Control List Mapping",
					"action": "List Sip Auth Calls Ip Access Control List Mapping",
					"description": "Retrieve a list of IP Access Control List mappings belonging to the domain used in the request",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/Domains/{{$parameter[\"DomainSid\"]}}/Auth/Calls/IpAccessControlListMappings.json"
						}
					}
				},
				{
					"name": "Create Sip Auth Calls Ip Access Control List Mapping",
					"value": "Create Sip Auth Calls Ip Access Control List Mapping",
					"action": "Create Sip Auth Calls Ip Access Control List Mapping",
					"description": "Create a new IP Access Control List mapping",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/Domains/{{$parameter[\"DomainSid\"]}}/Auth/Calls/IpAccessControlListMappings.json"
						}
					}
				},
				{
					"name": "Delete Sip Auth Calls Ip Access Control List Mapping",
					"value": "Delete Sip Auth Calls Ip Access Control List Mapping",
					"action": "Delete Sip Auth Calls Ip Access Control List Mapping",
					"description": "Delete an IP Access Control List mapping from the requested domain",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/Domains/{{$parameter[\"DomainSid\"]}}/Auth/Calls/IpAccessControlListMappings/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Sip Auth Calls Ip Access Control List Mapping",
					"value": "Fetch Sip Auth Calls Ip Access Control List Mapping",
					"action": "Fetch Sip Auth Calls Ip Access Control List Mapping",
					"description": "Fetch a specific instance of an IP Access Control List mapping",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/Domains/{{$parameter[\"DomainSid\"]}}/Auth/Calls/IpAccessControlListMappings/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "List Sip Auth Registrations Credential List Mapping",
					"value": "List Sip Auth Registrations Credential List Mapping",
					"action": "List Sip Auth Registrations Credential List Mapping",
					"description": "Retrieve a list of credential list mappings belonging to the domain used in the request",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/Domains/{{$parameter[\"DomainSid\"]}}/Auth/Registrations/CredentialListMappings.json"
						}
					}
				},
				{
					"name": "Create Sip Auth Registrations Credential List Mapping",
					"value": "Create Sip Auth Registrations Credential List Mapping",
					"action": "Create Sip Auth Registrations Credential List Mapping",
					"description": "Create a new credential list mapping resource",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/Domains/{{$parameter[\"DomainSid\"]}}/Auth/Registrations/CredentialListMappings.json"
						}
					}
				},
				{
					"name": "Delete Sip Auth Registrations Credential List Mapping",
					"value": "Delete Sip Auth Registrations Credential List Mapping",
					"action": "Delete Sip Auth Registrations Credential List Mapping",
					"description": "Delete a credential list mapping from the requested domain",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/Domains/{{$parameter[\"DomainSid\"]}}/Auth/Registrations/CredentialListMappings/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Sip Auth Registrations Credential List Mapping",
					"value": "Fetch Sip Auth Registrations Credential List Mapping",
					"action": "Fetch Sip Auth Registrations Credential List Mapping",
					"description": "Fetch a specific instance of a credential list mapping",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/Domains/{{$parameter[\"DomainSid\"]}}/Auth/Registrations/CredentialListMappings/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "List Sip Credential List Mapping",
					"value": "List Sip Credential List Mapping",
					"action": "List Sip Credential List Mapping",
					"description": "Read multiple CredentialListMapping resources from an account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/Domains/{{$parameter[\"DomainSid\"]}}/CredentialListMappings.json"
						}
					}
				},
				{
					"name": "Create Sip Credential List Mapping",
					"value": "Create Sip Credential List Mapping",
					"action": "Create Sip Credential List Mapping",
					"description": "Create a CredentialListMapping resource for an account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/Domains/{{$parameter[\"DomainSid\"]}}/CredentialListMappings.json"
						}
					}
				},
				{
					"name": "Delete Sip Credential List Mapping",
					"value": "Delete Sip Credential List Mapping",
					"action": "Delete Sip Credential List Mapping",
					"description": "Delete a CredentialListMapping resource from an account.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/Domains/{{$parameter[\"DomainSid\"]}}/CredentialListMappings/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Sip Credential List Mapping",
					"value": "Fetch Sip Credential List Mapping",
					"action": "Fetch Sip Credential List Mapping",
					"description": "Fetch a single CredentialListMapping resource from an account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/Domains/{{$parameter[\"DomainSid\"]}}/CredentialListMappings/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "List Sip Ip Access Control List Mapping",
					"value": "List Sip Ip Access Control List Mapping",
					"action": "List Sip Ip Access Control List Mapping",
					"description": "Retrieve a list of IpAccessControlListMapping resources.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/Domains/{{$parameter[\"DomainSid\"]}}/IpAccessControlListMappings.json"
						}
					}
				},
				{
					"name": "Create Sip Ip Access Control List Mapping",
					"value": "Create Sip Ip Access Control List Mapping",
					"action": "Create Sip Ip Access Control List Mapping",
					"description": "Create a new IpAccessControlListMapping resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/Domains/{{$parameter[\"DomainSid\"]}}/IpAccessControlListMappings.json"
						}
					}
				},
				{
					"name": "Delete Sip Ip Access Control List Mapping",
					"value": "Delete Sip Ip Access Control List Mapping",
					"action": "Delete Sip Ip Access Control List Mapping",
					"description": "Delete an IpAccessControlListMapping resource.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/Domains/{{$parameter[\"DomainSid\"]}}/IpAccessControlListMappings/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Sip Ip Access Control List Mapping",
					"value": "Fetch Sip Ip Access Control List Mapping",
					"action": "Fetch Sip Ip Access Control List Mapping",
					"description": "Fetch an IpAccessControlListMapping resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/Domains/{{$parameter[\"DomainSid\"]}}/IpAccessControlListMappings/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Delete Sip Domain",
					"value": "Delete Sip Domain",
					"action": "Delete Sip Domain",
					"description": "Delete an instance of a Domain",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/Domains/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Sip Domain",
					"value": "Fetch Sip Domain",
					"action": "Fetch Sip Domain",
					"description": "Fetch an instance of a Domain",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/Domains/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Update Sip Domain",
					"value": "Update Sip Domain",
					"action": "Update Sip Domain",
					"description": "Update the attributes of a domain",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/Domains/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "List Sip Ip Access Control List",
					"value": "List Sip Ip Access Control List",
					"action": "List Sip Ip Access Control List",
					"description": "Retrieve a list of IpAccessControlLists that belong to the account used to make the request",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/IpAccessControlLists.json"
						}
					}
				},
				{
					"name": "Create Sip Ip Access Control List",
					"value": "Create Sip Ip Access Control List",
					"action": "Create Sip Ip Access Control List",
					"description": "Create a new IpAccessControlList resource",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/IpAccessControlLists.json"
						}
					}
				},
				{
					"name": "List Sip Ip Address",
					"value": "List Sip Ip Address",
					"action": "List Sip Ip Address",
					"description": "Read multiple IpAddress resources.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/IpAccessControlLists/{{$parameter[\"IpAccessControlListSid\"]}}/IpAddresses.json"
						}
					}
				},
				{
					"name": "Create Sip Ip Address",
					"value": "Create Sip Ip Address",
					"action": "Create Sip Ip Address",
					"description": "Create a new IpAddress resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/IpAccessControlLists/{{$parameter[\"IpAccessControlListSid\"]}}/IpAddresses.json"
						}
					}
				},
				{
					"name": "Delete Sip Ip Address",
					"value": "Delete Sip Ip Address",
					"action": "Delete Sip Ip Address",
					"description": "Delete an IpAddress resource.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/IpAccessControlLists/{{$parameter[\"IpAccessControlListSid\"]}}/IpAddresses/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Sip Ip Address",
					"value": "Fetch Sip Ip Address",
					"action": "Fetch Sip Ip Address",
					"description": "Read one IpAddress resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/IpAccessControlLists/{{$parameter[\"IpAccessControlListSid\"]}}/IpAddresses/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Update Sip Ip Address",
					"value": "Update Sip Ip Address",
					"action": "Update Sip Ip Address",
					"description": "Update an IpAddress resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/IpAccessControlLists/{{$parameter[\"IpAccessControlListSid\"]}}/IpAddresses/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Delete Sip Ip Access Control List",
					"value": "Delete Sip Ip Access Control List",
					"action": "Delete Sip Ip Access Control List",
					"description": "Delete an IpAccessControlList from the requested account",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/IpAccessControlLists/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Sip Ip Access Control List",
					"value": "Fetch Sip Ip Access Control List",
					"action": "Fetch Sip Ip Access Control List",
					"description": "Fetch a specific instance of an IpAccessControlList",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/IpAccessControlLists/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Update Sip Ip Access Control List",
					"value": "Update Sip Ip Access Control List",
					"action": "Update Sip Ip Access Control List",
					"description": "Rename an IpAccessControlList",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SIP/IpAccessControlLists/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "List Short Code",
					"value": "List Short Code",
					"action": "List Short Code",
					"description": "Retrieve a list of short-codes belonging to the account used to make the request",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SMS/ShortCodes.json"
						}
					}
				},
				{
					"name": "Fetch Short Code",
					"value": "Fetch Short Code",
					"action": "Fetch Short Code",
					"description": "Fetch an instance of a short code",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SMS/ShortCodes/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Update Short Code",
					"value": "Update Short Code",
					"action": "Update Short Code",
					"description": "Update a short code with the following parameters",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SMS/ShortCodes/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "List Signing Key",
					"value": "List Signing Key",
					"action": "List Signing Key",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SigningKeys.json"
						}
					}
				},
				{
					"name": "Create New Signing Key",
					"value": "Create New Signing Key",
					"action": "Create New Signing Key",
					"description": "Create a new Signing Key for the account making the request.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SigningKeys.json"
						}
					}
				},
				{
					"name": "Delete Signing Key",
					"value": "Delete Signing Key",
					"action": "Delete Signing Key",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SigningKeys/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Signing Key",
					"value": "Fetch Signing Key",
					"action": "Fetch Signing Key",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SigningKeys/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Update Signing Key",
					"value": "Update Signing Key",
					"action": "Update Signing Key",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/SigningKeys/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Create Token",
					"value": "Create Token",
					"action": "Create Token",
					"description": "Create a new token for ICE servers",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Tokens.json"
						}
					}
				},
				{
					"name": "List Transcription",
					"value": "List Transcription",
					"action": "List Transcription",
					"description": "Retrieve a list of transcriptions belonging to the account used to make the request",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Transcriptions.json"
						}
					}
				},
				{
					"name": "Delete Transcription",
					"value": "Delete Transcription",
					"action": "Delete Transcription",
					"description": "Delete a transcription from the account used to make the request",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Transcriptions/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Transcription",
					"value": "Fetch Transcription",
					"action": "Fetch Transcription",
					"description": "Fetch an instance of a Transcription",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Transcriptions/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "List Usage Record",
					"value": "List Usage Record",
					"action": "List Usage Record",
					"description": "Retrieve a list of usage-records belonging to the account used to make the request",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Usage/Records.json"
						}
					}
				},
				{
					"name": "List Usage Record All Time",
					"value": "List Usage Record All Time",
					"action": "List Usage Record All Time",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Usage/Records/AllTime.json"
						}
					}
				},
				{
					"name": "List Usage Record Daily",
					"value": "List Usage Record Daily",
					"action": "List Usage Record Daily",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Usage/Records/Daily.json"
						}
					}
				},
				{
					"name": "List Usage Record Last Month",
					"value": "List Usage Record Last Month",
					"action": "List Usage Record Last Month",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Usage/Records/LastMonth.json"
						}
					}
				},
				{
					"name": "List Usage Record Monthly",
					"value": "List Usage Record Monthly",
					"action": "List Usage Record Monthly",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Usage/Records/Monthly.json"
						}
					}
				},
				{
					"name": "List Usage Record This Month",
					"value": "List Usage Record This Month",
					"action": "List Usage Record This Month",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Usage/Records/ThisMonth.json"
						}
					}
				},
				{
					"name": "List Usage Record Today",
					"value": "List Usage Record Today",
					"action": "List Usage Record Today",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Usage/Records/Today.json"
						}
					}
				},
				{
					"name": "List Usage Record Yearly",
					"value": "List Usage Record Yearly",
					"action": "List Usage Record Yearly",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Usage/Records/Yearly.json"
						}
					}
				},
				{
					"name": "List Usage Record Yesterday",
					"value": "List Usage Record Yesterday",
					"action": "List Usage Record Yesterday",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Usage/Records/Yesterday.json"
						}
					}
				},
				{
					"name": "List Usage Trigger",
					"value": "List Usage Trigger",
					"action": "List Usage Trigger",
					"description": "Retrieve a list of usage-triggers belonging to the account used to make the request",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Usage/Triggers.json"
						}
					}
				},
				{
					"name": "Create Usage Trigger",
					"value": "Create Usage Trigger",
					"action": "Create Usage Trigger",
					"description": "Create a new UsageTrigger",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Usage/Triggers.json"
						}
					}
				},
				{
					"name": "Delete Usage Trigger",
					"value": "Delete Usage Trigger",
					"action": "Delete Usage Trigger",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Usage/Triggers/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Usage Trigger",
					"value": "Fetch Usage Trigger",
					"action": "Fetch Usage Trigger",
					"description": "Fetch and instance of a usage-trigger",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Usage/Triggers/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Update Usage Trigger",
					"value": "Update Usage Trigger",
					"action": "Update Usage Trigger",
					"description": "Update an instance of a usage trigger",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"AccountSid\"]}}/Usage/Triggers/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Fetch Account",
					"value": "Fetch Account",
					"action": "Fetch Account",
					"description": "Fetch the account specified by the provided Account Sid",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"Sid\"]}}.json"
						}
					}
				},
				{
					"name": "Update Account",
					"value": "Update Account",
					"action": "Update Account",
					"description": "Modify the properties of a given Account",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2010-04-01/Accounts/{{$parameter[\"Sid\"]}}.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /2010-04-01/Accounts.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Account"
					]
				}
			}
		},
		{
			"displayName": "Friendly Name",
			"name": "FriendlyName",
			"description": "Only return the Account resources with friendly names that exactly match this name.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "FriendlyName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Account"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "Status",
			"description": "Only return Account resources with the given status. Can be `closed`, `suspended` or `active`.",
			"default": "active",
			"type": "options",
			"options": [
				{
					"name": "Active",
					"value": "active"
				},
				{
					"name": "Suspended",
					"value": "suspended"
				},
				{
					"name": "Closed",
					"value": "closed"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Account"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Account"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Account"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Account"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Account"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Account"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Account"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Account"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Addresses.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Address"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that is responsible for the Address resource to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Address"
					]
				}
			}
		},
		{
			"displayName": "Customer Name",
			"name": "CustomerName",
			"description": "The `customer_name` of the Address resources to read.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "CustomerName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Address"
					]
				}
			}
		},
		{
			"displayName": "Friendly Name",
			"name": "FriendlyName",
			"description": "The string that identifies the Address resources to read.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "FriendlyName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Address"
					]
				}
			}
		},
		{
			"displayName": "Iso Country",
			"name": "IsoCountry",
			"description": "The ISO country code of the Address resources to read.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "IsoCountry",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Address"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Address"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Address"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Address"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Address"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Addresses.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Address"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that will be responsible for the new Address resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Address"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Addresses.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Address"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Address"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Addresses/{AddressSid}/DependentPhoneNumbers.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dependent Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the DependentPhoneNumber resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dependent Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Address Sid",
			"name": "AddressSid",
			"required": true,
			"description": "The SID of the Address resource associated with the phone number.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dependent Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dependent Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dependent Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dependent Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dependent Phone Number"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/Addresses/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Address"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that is responsible for the Address resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Address"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Address resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Address"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Address"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Addresses/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Address"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that is responsible for the Address resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Address"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Address resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Address"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Address"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Addresses/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Address"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that is responsible for the Address resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Address"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Address resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Address"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Addresses/{Sid}.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Address"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Address"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Applications.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Application resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application"
					]
				}
			}
		},
		{
			"displayName": "Friendly Name",
			"name": "FriendlyName",
			"description": "The string that identifies the Application resources to read.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "FriendlyName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Applications.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that will create the resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Applications.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/Applications/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Application resources to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Application resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Applications/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Application"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Application resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Application"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Application resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Application"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Application"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Applications/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Application resources to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Application resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Applications/{Sid}.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/AuthorizedConnectApps.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Authorized Connect App"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the AuthorizedConnectApp resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Authorized Connect App"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Authorized Connect App"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Authorized Connect App"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Authorized Connect App"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Authorized Connect App"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/AuthorizedConnectApps/{ConnectAppSid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Authorized Connect App"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the AuthorizedConnectApp resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Authorized Connect App"
					]
				}
			}
		},
		{
			"displayName": "Connect App Sid",
			"name": "ConnectAppSid",
			"required": true,
			"description": "The SID of the Connect App to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Authorized Connect App"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Authorized Connect App"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/AvailablePhoneNumbers.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Country"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) requesting the available phone number Country resources.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Country"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Country"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Country"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Country"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Country"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/AvailablePhoneNumbers/{CountryCode}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Available Phone Number Country"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) requesting the available phone number Country resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Available Phone Number Country"
					]
				}
			}
		},
		{
			"displayName": "Country Code",
			"name": "CountryCode",
			"required": true,
			"description": "The [ISO-3166-1](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the country to fetch available phone number information about.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Available Phone Number Country"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Available Phone Number Country"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/AvailablePhoneNumbers/{CountryCode}/Local.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) requesting the AvailablePhoneNumber resources.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Country Code",
			"name": "CountryCode",
			"required": true,
			"description": "The [ISO-3166-1](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the country from which to read phone numbers.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Area Code",
			"name": "AreaCode",
			"description": "The area code of the phone numbers to read. Applies to only phone numbers in the US and Canada.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "AreaCode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Contains",
			"name": "Contains",
			"description": "The pattern on which to match phone numbers. Valid characters are `*`, `0-9`, `a-z`, and `A-Z`. The `*` character matches any single digit. For examples, see [Example 2](https://www.twilio.com/docs/phone-numbers/api/availablephonenumberlocal-resource?code-sample=code-find-phone-numbers-by-number-pattern) and [Example 3](https://www.twilio.com/docs/phone-numbers/api/availablephonenumberlocal-resource?code-sample=code-find-phone-numbers-by-character-pattern). If specified, this value must have at least two characters.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Contains",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Sms Enabled",
			"name": "SmsEnabled",
			"description": "Whether the phone numbers can receive text messages. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "SmsEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Mms Enabled",
			"name": "MmsEnabled",
			"description": "Whether the phone numbers can receive MMS messages. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "MmsEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Voice Enabled",
			"name": "VoiceEnabled",
			"description": "Whether the phone numbers can receive calls. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "VoiceEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Exclude All Address Required",
			"name": "ExcludeAllAddressRequired",
			"description": "Whether to exclude phone numbers that require an [Address](https://www.twilio.com/docs/usage/api/address). Can be: `true` or `false` and the default is `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExcludeAllAddressRequired",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Exclude Local Address Required",
			"name": "ExcludeLocalAddressRequired",
			"description": "Whether to exclude phone numbers that require a local [Address](https://www.twilio.com/docs/usage/api/address). Can be: `true` or `false` and the default is `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExcludeLocalAddressRequired",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Exclude Foreign Address Required",
			"name": "ExcludeForeignAddressRequired",
			"description": "Whether to exclude phone numbers that require a foreign [Address](https://www.twilio.com/docs/usage/api/address). Can be: `true` or `false` and the default is `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExcludeForeignAddressRequired",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Beta",
			"name": "Beta",
			"description": "Whether to read phone numbers that are new to the Twilio platform. Can be: `true` or `false` and the default is `true`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "Beta",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Near Number",
			"name": "NearNumber",
			"description": "Given a phone number, find a geographically close number within `distance` miles. Distance defaults to 25 miles. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NearNumber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Near Lat Long",
			"name": "NearLatLong",
			"description": "Given a latitude/longitude pair `lat,long` find geographically close numbers within `distance` miles. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NearLatLong",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Distance",
			"name": "Distance",
			"description": "The search radius, in miles, for a `near_` query.  Can be up to `500` and the default is `25`. Applies to only phone numbers in the US and Canada.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Distance",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "In Postal Code",
			"name": "InPostalCode",
			"description": "Limit results to a particular postal code. Given a phone number, search within the same postal code as that number. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InPostalCode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "In Region",
			"name": "InRegion",
			"description": "Limit results to a particular region, state, or province. Given a phone number, search within the same region as that number. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InRegion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "In Rate Center",
			"name": "InRateCenter",
			"description": "Limit results to a specific rate center, or given a phone number search within the same rate center as that number. Requires `in_lata` to be set as well. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InRateCenter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "In Lata",
			"name": "InLata",
			"description": "Limit results to a specific local access and transport area ([LATA](https://en.wikipedia.org/wiki/Local_access_and_transport_area)). Given a phone number, search within the same [LATA](https://en.wikipedia.org/wiki/Local_access_and_transport_area) as that number. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InLata",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "In Locality",
			"name": "InLocality",
			"description": "Limit results to a particular locality or city. Given a phone number, search within the same Locality as that number.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InLocality",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Fax Enabled",
			"name": "FaxEnabled",
			"description": "Whether the phone numbers can receive faxes. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "FaxEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/AvailablePhoneNumbers/{CountryCode}/MachineToMachine.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Machine To Machine"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) requesting the AvailablePhoneNumber resources.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Machine To Machine"
					]
				}
			}
		},
		{
			"displayName": "Country Code",
			"name": "CountryCode",
			"required": true,
			"description": "The [ISO-3166-1](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the country from which to read phone numbers.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Machine To Machine"
					]
				}
			}
		},
		{
			"displayName": "Area Code",
			"name": "AreaCode",
			"description": "The area code of the phone numbers to read. Applies to only phone numbers in the US and Canada.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "AreaCode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Machine To Machine"
					]
				}
			}
		},
		{
			"displayName": "Contains",
			"name": "Contains",
			"description": "The pattern on which to match phone numbers. Valid characters are `*`, `0-9`, `a-z`, and `A-Z`. The `*` character matches any single digit. For examples, see [Example 2](https://www.twilio.com/docs/phone-numbers/api/availablephonenumber-resource#local-get-basic-example-2) and [Example 3](https://www.twilio.com/docs/phone-numbers/api/availablephonenumber-resource#local-get-basic-example-3). If specified, this value must have at least two characters.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Contains",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Machine To Machine"
					]
				}
			}
		},
		{
			"displayName": "Sms Enabled",
			"name": "SmsEnabled",
			"description": "Whether the phone numbers can receive text messages. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "SmsEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Machine To Machine"
					]
				}
			}
		},
		{
			"displayName": "Mms Enabled",
			"name": "MmsEnabled",
			"description": "Whether the phone numbers can receive MMS messages. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "MmsEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Machine To Machine"
					]
				}
			}
		},
		{
			"displayName": "Voice Enabled",
			"name": "VoiceEnabled",
			"description": "Whether the phone numbers can receive calls. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "VoiceEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Machine To Machine"
					]
				}
			}
		},
		{
			"displayName": "Exclude All Address Required",
			"name": "ExcludeAllAddressRequired",
			"description": "Whether to exclude phone numbers that require an [Address](https://www.twilio.com/docs/usage/api/address). Can be: `true` or `false` and the default is `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExcludeAllAddressRequired",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Machine To Machine"
					]
				}
			}
		},
		{
			"displayName": "Exclude Local Address Required",
			"name": "ExcludeLocalAddressRequired",
			"description": "Whether to exclude phone numbers that require a local [Address](https://www.twilio.com/docs/usage/api/address). Can be: `true` or `false` and the default is `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExcludeLocalAddressRequired",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Machine To Machine"
					]
				}
			}
		},
		{
			"displayName": "Exclude Foreign Address Required",
			"name": "ExcludeForeignAddressRequired",
			"description": "Whether to exclude phone numbers that require a foreign [Address](https://www.twilio.com/docs/usage/api/address). Can be: `true` or `false` and the default is `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExcludeForeignAddressRequired",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Machine To Machine"
					]
				}
			}
		},
		{
			"displayName": "Beta",
			"name": "Beta",
			"description": "Whether to read phone numbers that are new to the Twilio platform. Can be: `true` or `false` and the default is `true`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "Beta",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Machine To Machine"
					]
				}
			}
		},
		{
			"displayName": "Near Number",
			"name": "NearNumber",
			"description": "Given a phone number, find a geographically close number within `distance` miles. Distance defaults to 25 miles. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NearNumber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Machine To Machine"
					]
				}
			}
		},
		{
			"displayName": "Near Lat Long",
			"name": "NearLatLong",
			"description": "Given a latitude/longitude pair `lat,long` find geographically close numbers within `distance` miles. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NearLatLong",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Machine To Machine"
					]
				}
			}
		},
		{
			"displayName": "Distance",
			"name": "Distance",
			"description": "The search radius, in miles, for a `near_` query.  Can be up to `500` and the default is `25`. Applies to only phone numbers in the US and Canada.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Distance",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Machine To Machine"
					]
				}
			}
		},
		{
			"displayName": "In Postal Code",
			"name": "InPostalCode",
			"description": "Limit results to a particular postal code. Given a phone number, search within the same postal code as that number. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InPostalCode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Machine To Machine"
					]
				}
			}
		},
		{
			"displayName": "In Region",
			"name": "InRegion",
			"description": "Limit results to a particular region, state, or province. Given a phone number, search within the same region as that number. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InRegion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Machine To Machine"
					]
				}
			}
		},
		{
			"displayName": "In Rate Center",
			"name": "InRateCenter",
			"description": "Limit results to a specific rate center, or given a phone number search within the same rate center as that number. Requires `in_lata` to be set as well. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InRateCenter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Machine To Machine"
					]
				}
			}
		},
		{
			"displayName": "In Lata",
			"name": "InLata",
			"description": "Limit results to a specific local access and transport area ([LATA](https://en.wikipedia.org/wiki/Local_access_and_transport_area)). Given a phone number, search within the same [LATA](https://en.wikipedia.org/wiki/Local_access_and_transport_area) as that number. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InLata",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Machine To Machine"
					]
				}
			}
		},
		{
			"displayName": "In Locality",
			"name": "InLocality",
			"description": "Limit results to a particular locality or city. Given a phone number, search within the same Locality as that number.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InLocality",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Machine To Machine"
					]
				}
			}
		},
		{
			"displayName": "Fax Enabled",
			"name": "FaxEnabled",
			"description": "Whether the phone numbers can receive faxes. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "FaxEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Machine To Machine"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Machine To Machine"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Machine To Machine"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Machine To Machine"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Machine To Machine"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/AvailablePhoneNumbers/{CountryCode}/Mobile.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) requesting the AvailablePhoneNumber resources.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Country Code",
			"name": "CountryCode",
			"required": true,
			"description": "The [ISO-3166-1](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the country from which to read phone numbers.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Area Code",
			"name": "AreaCode",
			"description": "The area code of the phone numbers to read. Applies to only phone numbers in the US and Canada.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "AreaCode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Contains",
			"name": "Contains",
			"description": "The pattern on which to match phone numbers. Valid characters are `*`, `0-9`, `a-z`, and `A-Z`. The `*` character matches any single digit. For examples, see [Example 2](https://www.twilio.com/docs/phone-numbers/api/availablephonenumber-resource#local-get-basic-example-2) and [Example 3](https://www.twilio.com/docs/phone-numbers/api/availablephonenumber-resource#local-get-basic-example-3). If specified, this value must have at least two characters.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Contains",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Sms Enabled",
			"name": "SmsEnabled",
			"description": "Whether the phone numbers can receive text messages. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "SmsEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Mms Enabled",
			"name": "MmsEnabled",
			"description": "Whether the phone numbers can receive MMS messages. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "MmsEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Voice Enabled",
			"name": "VoiceEnabled",
			"description": "Whether the phone numbers can receive calls. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "VoiceEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Exclude All Address Required",
			"name": "ExcludeAllAddressRequired",
			"description": "Whether to exclude phone numbers that require an [Address](https://www.twilio.com/docs/usage/api/address). Can be: `true` or `false` and the default is `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExcludeAllAddressRequired",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Exclude Local Address Required",
			"name": "ExcludeLocalAddressRequired",
			"description": "Whether to exclude phone numbers that require a local [Address](https://www.twilio.com/docs/usage/api/address). Can be: `true` or `false` and the default is `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExcludeLocalAddressRequired",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Exclude Foreign Address Required",
			"name": "ExcludeForeignAddressRequired",
			"description": "Whether to exclude phone numbers that require a foreign [Address](https://www.twilio.com/docs/usage/api/address). Can be: `true` or `false` and the default is `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExcludeForeignAddressRequired",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Beta",
			"name": "Beta",
			"description": "Whether to read phone numbers that are new to the Twilio platform. Can be: `true` or `false` and the default is `true`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "Beta",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Near Number",
			"name": "NearNumber",
			"description": "Given a phone number, find a geographically close number within `distance` miles. Distance defaults to 25 miles. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NearNumber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Near Lat Long",
			"name": "NearLatLong",
			"description": "Given a latitude/longitude pair `lat,long` find geographically close numbers within `distance` miles. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NearLatLong",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Distance",
			"name": "Distance",
			"description": "The search radius, in miles, for a `near_` query.  Can be up to `500` and the default is `25`. Applies to only phone numbers in the US and Canada.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Distance",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "In Postal Code",
			"name": "InPostalCode",
			"description": "Limit results to a particular postal code. Given a phone number, search within the same postal code as that number. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InPostalCode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "In Region",
			"name": "InRegion",
			"description": "Limit results to a particular region, state, or province. Given a phone number, search within the same region as that number. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InRegion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "In Rate Center",
			"name": "InRateCenter",
			"description": "Limit results to a specific rate center, or given a phone number search within the same rate center as that number. Requires `in_lata` to be set as well. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InRateCenter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "In Lata",
			"name": "InLata",
			"description": "Limit results to a specific local access and transport area ([LATA](https://en.wikipedia.org/wiki/Local_access_and_transport_area)). Given a phone number, search within the same [LATA](https://en.wikipedia.org/wiki/Local_access_and_transport_area) as that number. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InLata",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "In Locality",
			"name": "InLocality",
			"description": "Limit results to a particular locality or city. Given a phone number, search within the same Locality as that number.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InLocality",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Fax Enabled",
			"name": "FaxEnabled",
			"description": "Whether the phone numbers can receive faxes. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "FaxEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/AvailablePhoneNumbers/{CountryCode}/National.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number National"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) requesting the AvailablePhoneNumber resources.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number National"
					]
				}
			}
		},
		{
			"displayName": "Country Code",
			"name": "CountryCode",
			"required": true,
			"description": "The [ISO-3166-1](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the country from which to read phone numbers.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number National"
					]
				}
			}
		},
		{
			"displayName": "Area Code",
			"name": "AreaCode",
			"description": "The area code of the phone numbers to read. Applies to only phone numbers in the US and Canada.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "AreaCode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number National"
					]
				}
			}
		},
		{
			"displayName": "Contains",
			"name": "Contains",
			"description": "The pattern on which to match phone numbers. Valid characters are `*`, `0-9`, `a-z`, and `A-Z`. The `*` character matches any single digit. For examples, see [Example 2](https://www.twilio.com/docs/phone-numbers/api/availablephonenumber-resource#local-get-basic-example-2) and [Example 3](https://www.twilio.com/docs/phone-numbers/api/availablephonenumber-resource#local-get-basic-example-3). If specified, this value must have at least two characters.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Contains",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number National"
					]
				}
			}
		},
		{
			"displayName": "Sms Enabled",
			"name": "SmsEnabled",
			"description": "Whether the phone numbers can receive text messages. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "SmsEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number National"
					]
				}
			}
		},
		{
			"displayName": "Mms Enabled",
			"name": "MmsEnabled",
			"description": "Whether the phone numbers can receive MMS messages. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "MmsEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number National"
					]
				}
			}
		},
		{
			"displayName": "Voice Enabled",
			"name": "VoiceEnabled",
			"description": "Whether the phone numbers can receive calls. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "VoiceEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number National"
					]
				}
			}
		},
		{
			"displayName": "Exclude All Address Required",
			"name": "ExcludeAllAddressRequired",
			"description": "Whether to exclude phone numbers that require an [Address](https://www.twilio.com/docs/usage/api/address). Can be: `true` or `false` and the default is `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExcludeAllAddressRequired",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number National"
					]
				}
			}
		},
		{
			"displayName": "Exclude Local Address Required",
			"name": "ExcludeLocalAddressRequired",
			"description": "Whether to exclude phone numbers that require a local [Address](https://www.twilio.com/docs/usage/api/address). Can be: `true` or `false` and the default is `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExcludeLocalAddressRequired",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number National"
					]
				}
			}
		},
		{
			"displayName": "Exclude Foreign Address Required",
			"name": "ExcludeForeignAddressRequired",
			"description": "Whether to exclude phone numbers that require a foreign [Address](https://www.twilio.com/docs/usage/api/address). Can be: `true` or `false` and the default is `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExcludeForeignAddressRequired",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number National"
					]
				}
			}
		},
		{
			"displayName": "Beta",
			"name": "Beta",
			"description": "Whether to read phone numbers that are new to the Twilio platform. Can be: `true` or `false` and the default is `true`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "Beta",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number National"
					]
				}
			}
		},
		{
			"displayName": "Near Number",
			"name": "NearNumber",
			"description": "Given a phone number, find a geographically close number within `distance` miles. Distance defaults to 25 miles. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NearNumber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number National"
					]
				}
			}
		},
		{
			"displayName": "Near Lat Long",
			"name": "NearLatLong",
			"description": "Given a latitude/longitude pair `lat,long` find geographically close numbers within `distance` miles. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NearLatLong",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number National"
					]
				}
			}
		},
		{
			"displayName": "Distance",
			"name": "Distance",
			"description": "The search radius, in miles, for a `near_` query.  Can be up to `500` and the default is `25`. Applies to only phone numbers in the US and Canada.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Distance",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number National"
					]
				}
			}
		},
		{
			"displayName": "In Postal Code",
			"name": "InPostalCode",
			"description": "Limit results to a particular postal code. Given a phone number, search within the same postal code as that number. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InPostalCode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number National"
					]
				}
			}
		},
		{
			"displayName": "In Region",
			"name": "InRegion",
			"description": "Limit results to a particular region, state, or province. Given a phone number, search within the same region as that number. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InRegion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number National"
					]
				}
			}
		},
		{
			"displayName": "In Rate Center",
			"name": "InRateCenter",
			"description": "Limit results to a specific rate center, or given a phone number search within the same rate center as that number. Requires `in_lata` to be set as well. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InRateCenter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number National"
					]
				}
			}
		},
		{
			"displayName": "In Lata",
			"name": "InLata",
			"description": "Limit results to a specific local access and transport area ([LATA](https://en.wikipedia.org/wiki/Local_access_and_transport_area)). Given a phone number, search within the same [LATA](https://en.wikipedia.org/wiki/Local_access_and_transport_area) as that number. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InLata",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number National"
					]
				}
			}
		},
		{
			"displayName": "In Locality",
			"name": "InLocality",
			"description": "Limit results to a particular locality or city. Given a phone number, search within the same Locality as that number.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InLocality",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number National"
					]
				}
			}
		},
		{
			"displayName": "Fax Enabled",
			"name": "FaxEnabled",
			"description": "Whether the phone numbers can receive faxes. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "FaxEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number National"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number National"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number National"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number National"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number National"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/AvailablePhoneNumbers/{CountryCode}/SharedCost.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Shared Cost"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) requesting the AvailablePhoneNumber resources.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Shared Cost"
					]
				}
			}
		},
		{
			"displayName": "Country Code",
			"name": "CountryCode",
			"required": true,
			"description": "The [ISO-3166-1](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the country from which to read phone numbers.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Shared Cost"
					]
				}
			}
		},
		{
			"displayName": "Area Code",
			"name": "AreaCode",
			"description": "The area code of the phone numbers to read. Applies to only phone numbers in the US and Canada.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "AreaCode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Shared Cost"
					]
				}
			}
		},
		{
			"displayName": "Contains",
			"name": "Contains",
			"description": "The pattern on which to match phone numbers. Valid characters are `*`, `0-9`, `a-z`, and `A-Z`. The `*` character matches any single digit. For examples, see [Example 2](https://www.twilio.com/docs/phone-numbers/api/availablephonenumber-resource#local-get-basic-example-2) and [Example 3](https://www.twilio.com/docs/phone-numbers/api/availablephonenumber-resource#local-get-basic-example-3). If specified, this value must have at least two characters.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Contains",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Shared Cost"
					]
				}
			}
		},
		{
			"displayName": "Sms Enabled",
			"name": "SmsEnabled",
			"description": "Whether the phone numbers can receive text messages. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "SmsEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Shared Cost"
					]
				}
			}
		},
		{
			"displayName": "Mms Enabled",
			"name": "MmsEnabled",
			"description": "Whether the phone numbers can receive MMS messages. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "MmsEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Shared Cost"
					]
				}
			}
		},
		{
			"displayName": "Voice Enabled",
			"name": "VoiceEnabled",
			"description": "Whether the phone numbers can receive calls. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "VoiceEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Shared Cost"
					]
				}
			}
		},
		{
			"displayName": "Exclude All Address Required",
			"name": "ExcludeAllAddressRequired",
			"description": "Whether to exclude phone numbers that require an [Address](https://www.twilio.com/docs/usage/api/address). Can be: `true` or `false` and the default is `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExcludeAllAddressRequired",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Shared Cost"
					]
				}
			}
		},
		{
			"displayName": "Exclude Local Address Required",
			"name": "ExcludeLocalAddressRequired",
			"description": "Whether to exclude phone numbers that require a local [Address](https://www.twilio.com/docs/usage/api/address). Can be: `true` or `false` and the default is `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExcludeLocalAddressRequired",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Shared Cost"
					]
				}
			}
		},
		{
			"displayName": "Exclude Foreign Address Required",
			"name": "ExcludeForeignAddressRequired",
			"description": "Whether to exclude phone numbers that require a foreign [Address](https://www.twilio.com/docs/usage/api/address). Can be: `true` or `false` and the default is `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExcludeForeignAddressRequired",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Shared Cost"
					]
				}
			}
		},
		{
			"displayName": "Beta",
			"name": "Beta",
			"description": "Whether to read phone numbers that are new to the Twilio platform. Can be: `true` or `false` and the default is `true`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "Beta",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Shared Cost"
					]
				}
			}
		},
		{
			"displayName": "Near Number",
			"name": "NearNumber",
			"description": "Given a phone number, find a geographically close number within `distance` miles. Distance defaults to 25 miles. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NearNumber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Shared Cost"
					]
				}
			}
		},
		{
			"displayName": "Near Lat Long",
			"name": "NearLatLong",
			"description": "Given a latitude/longitude pair `lat,long` find geographically close numbers within `distance` miles. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NearLatLong",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Shared Cost"
					]
				}
			}
		},
		{
			"displayName": "Distance",
			"name": "Distance",
			"description": "The search radius, in miles, for a `near_` query.  Can be up to `500` and the default is `25`. Applies to only phone numbers in the US and Canada.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Distance",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Shared Cost"
					]
				}
			}
		},
		{
			"displayName": "In Postal Code",
			"name": "InPostalCode",
			"description": "Limit results to a particular postal code. Given a phone number, search within the same postal code as that number. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InPostalCode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Shared Cost"
					]
				}
			}
		},
		{
			"displayName": "In Region",
			"name": "InRegion",
			"description": "Limit results to a particular region, state, or province. Given a phone number, search within the same region as that number. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InRegion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Shared Cost"
					]
				}
			}
		},
		{
			"displayName": "In Rate Center",
			"name": "InRateCenter",
			"description": "Limit results to a specific rate center, or given a phone number search within the same rate center as that number. Requires `in_lata` to be set as well. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InRateCenter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Shared Cost"
					]
				}
			}
		},
		{
			"displayName": "In Lata",
			"name": "InLata",
			"description": "Limit results to a specific local access and transport area ([LATA](https://en.wikipedia.org/wiki/Local_access_and_transport_area)). Given a phone number, search within the same [LATA](https://en.wikipedia.org/wiki/Local_access_and_transport_area) as that number. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InLata",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Shared Cost"
					]
				}
			}
		},
		{
			"displayName": "In Locality",
			"name": "InLocality",
			"description": "Limit results to a particular locality or city. Given a phone number, search within the same Locality as that number.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InLocality",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Shared Cost"
					]
				}
			}
		},
		{
			"displayName": "Fax Enabled",
			"name": "FaxEnabled",
			"description": "Whether the phone numbers can receive faxes. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "FaxEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Shared Cost"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Shared Cost"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Shared Cost"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Shared Cost"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Shared Cost"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/AvailablePhoneNumbers/{CountryCode}/TollFree.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) requesting the AvailablePhoneNumber resources.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Country Code",
			"name": "CountryCode",
			"required": true,
			"description": "The [ISO-3166-1](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the country from which to read phone numbers.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Area Code",
			"name": "AreaCode",
			"description": "The area code of the phone numbers to read. Applies to only phone numbers in the US and Canada.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "AreaCode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Contains",
			"name": "Contains",
			"description": "The pattern on which to match phone numbers. Valid characters are `*`, `0-9`, `a-z`, and `A-Z`. The `*` character matches any single digit. For examples, see [Example 2](https://www.twilio.com/docs/phone-numbers/api/availablephonenumber-resource#local-get-basic-example-2) and [Example 3](https://www.twilio.com/docs/phone-numbers/api/availablephonenumber-resource#local-get-basic-example-3). If specified, this value must have at least two characters.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Contains",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Sms Enabled",
			"name": "SmsEnabled",
			"description": "Whether the phone numbers can receive text messages. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "SmsEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Mms Enabled",
			"name": "MmsEnabled",
			"description": "Whether the phone numbers can receive MMS messages. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "MmsEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Voice Enabled",
			"name": "VoiceEnabled",
			"description": "Whether the phone numbers can receive calls. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "VoiceEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Exclude All Address Required",
			"name": "ExcludeAllAddressRequired",
			"description": "Whether to exclude phone numbers that require an [Address](https://www.twilio.com/docs/usage/api/address). Can be: `true` or `false` and the default is `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExcludeAllAddressRequired",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Exclude Local Address Required",
			"name": "ExcludeLocalAddressRequired",
			"description": "Whether to exclude phone numbers that require a local [Address](https://www.twilio.com/docs/usage/api/address). Can be: `true` or `false` and the default is `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExcludeLocalAddressRequired",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Exclude Foreign Address Required",
			"name": "ExcludeForeignAddressRequired",
			"description": "Whether to exclude phone numbers that require a foreign [Address](https://www.twilio.com/docs/usage/api/address). Can be: `true` or `false` and the default is `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExcludeForeignAddressRequired",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Beta",
			"name": "Beta",
			"description": "Whether to read phone numbers that are new to the Twilio platform. Can be: `true` or `false` and the default is `true`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "Beta",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Near Number",
			"name": "NearNumber",
			"description": "Given a phone number, find a geographically close number within `distance` miles. Distance defaults to 25 miles. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NearNumber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Near Lat Long",
			"name": "NearLatLong",
			"description": "Given a latitude/longitude pair `lat,long` find geographically close numbers within `distance` miles. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NearLatLong",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Distance",
			"name": "Distance",
			"description": "The search radius, in miles, for a `near_` query.  Can be up to `500` and the default is `25`. Applies to only phone numbers in the US and Canada.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Distance",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "In Postal Code",
			"name": "InPostalCode",
			"description": "Limit results to a particular postal code. Given a phone number, search within the same postal code as that number. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InPostalCode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "In Region",
			"name": "InRegion",
			"description": "Limit results to a particular region, state, or province. Given a phone number, search within the same region as that number. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InRegion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "In Rate Center",
			"name": "InRateCenter",
			"description": "Limit results to a specific rate center, or given a phone number search within the same rate center as that number. Requires `in_lata` to be set as well. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InRateCenter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "In Lata",
			"name": "InLata",
			"description": "Limit results to a specific local access and transport area ([LATA](https://en.wikipedia.org/wiki/Local_access_and_transport_area)). Given a phone number, search within the same [LATA](https://en.wikipedia.org/wiki/Local_access_and_transport_area) as that number. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InLata",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "In Locality",
			"name": "InLocality",
			"description": "Limit results to a particular locality or city. Given a phone number, search within the same Locality as that number.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InLocality",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Fax Enabled",
			"name": "FaxEnabled",
			"description": "Whether the phone numbers can receive faxes. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "FaxEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/AvailablePhoneNumbers/{CountryCode}/Voip.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Voip"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) requesting the AvailablePhoneNumber resources.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Voip"
					]
				}
			}
		},
		{
			"displayName": "Country Code",
			"name": "CountryCode",
			"required": true,
			"description": "The [ISO-3166-1](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the country from which to read phone numbers.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Voip"
					]
				}
			}
		},
		{
			"displayName": "Area Code",
			"name": "AreaCode",
			"description": "The area code of the phone numbers to read. Applies to only phone numbers in the US and Canada.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "AreaCode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Voip"
					]
				}
			}
		},
		{
			"displayName": "Contains",
			"name": "Contains",
			"description": "The pattern on which to match phone numbers. Valid characters are `*`, `0-9`, `a-z`, and `A-Z`. The `*` character matches any single digit. For examples, see [Example 2](https://www.twilio.com/docs/phone-numbers/api/availablephonenumber-resource#local-get-basic-example-2) and [Example 3](https://www.twilio.com/docs/phone-numbers/api/availablephonenumber-resource#local-get-basic-example-3). If specified, this value must have at least two characters.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Contains",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Voip"
					]
				}
			}
		},
		{
			"displayName": "Sms Enabled",
			"name": "SmsEnabled",
			"description": "Whether the phone numbers can receive text messages. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "SmsEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Voip"
					]
				}
			}
		},
		{
			"displayName": "Mms Enabled",
			"name": "MmsEnabled",
			"description": "Whether the phone numbers can receive MMS messages. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "MmsEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Voip"
					]
				}
			}
		},
		{
			"displayName": "Voice Enabled",
			"name": "VoiceEnabled",
			"description": "Whether the phone numbers can receive calls. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "VoiceEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Voip"
					]
				}
			}
		},
		{
			"displayName": "Exclude All Address Required",
			"name": "ExcludeAllAddressRequired",
			"description": "Whether to exclude phone numbers that require an [Address](https://www.twilio.com/docs/usage/api/address). Can be: `true` or `false` and the default is `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExcludeAllAddressRequired",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Voip"
					]
				}
			}
		},
		{
			"displayName": "Exclude Local Address Required",
			"name": "ExcludeLocalAddressRequired",
			"description": "Whether to exclude phone numbers that require a local [Address](https://www.twilio.com/docs/usage/api/address). Can be: `true` or `false` and the default is `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExcludeLocalAddressRequired",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Voip"
					]
				}
			}
		},
		{
			"displayName": "Exclude Foreign Address Required",
			"name": "ExcludeForeignAddressRequired",
			"description": "Whether to exclude phone numbers that require a foreign [Address](https://www.twilio.com/docs/usage/api/address). Can be: `true` or `false` and the default is `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExcludeForeignAddressRequired",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Voip"
					]
				}
			}
		},
		{
			"displayName": "Beta",
			"name": "Beta",
			"description": "Whether to read phone numbers that are new to the Twilio platform. Can be: `true` or `false` and the default is `true`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "Beta",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Voip"
					]
				}
			}
		},
		{
			"displayName": "Near Number",
			"name": "NearNumber",
			"description": "Given a phone number, find a geographically close number within `distance` miles. Distance defaults to 25 miles. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NearNumber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Voip"
					]
				}
			}
		},
		{
			"displayName": "Near Lat Long",
			"name": "NearLatLong",
			"description": "Given a latitude/longitude pair `lat,long` find geographically close numbers within `distance` miles. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NearLatLong",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Voip"
					]
				}
			}
		},
		{
			"displayName": "Distance",
			"name": "Distance",
			"description": "The search radius, in miles, for a `near_` query.  Can be up to `500` and the default is `25`. Applies to only phone numbers in the US and Canada.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Distance",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Voip"
					]
				}
			}
		},
		{
			"displayName": "In Postal Code",
			"name": "InPostalCode",
			"description": "Limit results to a particular postal code. Given a phone number, search within the same postal code as that number. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InPostalCode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Voip"
					]
				}
			}
		},
		{
			"displayName": "In Region",
			"name": "InRegion",
			"description": "Limit results to a particular region, state, or province. Given a phone number, search within the same region as that number. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InRegion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Voip"
					]
				}
			}
		},
		{
			"displayName": "In Rate Center",
			"name": "InRateCenter",
			"description": "Limit results to a specific rate center, or given a phone number search within the same rate center as that number. Requires `in_lata` to be set as well. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InRateCenter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Voip"
					]
				}
			}
		},
		{
			"displayName": "In Lata",
			"name": "InLata",
			"description": "Limit results to a specific local access and transport area ([LATA](https://en.wikipedia.org/wiki/Local_access_and_transport_area)). Given a phone number, search within the same [LATA](https://en.wikipedia.org/wiki/Local_access_and_transport_area) as that number. Applies to only phone numbers in the US and Canada.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InLata",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Voip"
					]
				}
			}
		},
		{
			"displayName": "In Locality",
			"name": "InLocality",
			"description": "Limit results to a particular locality or city. Given a phone number, search within the same Locality as that number.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "InLocality",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Voip"
					]
				}
			}
		},
		{
			"displayName": "Fax Enabled",
			"name": "FaxEnabled",
			"description": "Whether the phone numbers can receive faxes. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "FaxEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Voip"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Voip"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Voip"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Voip"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Available Phone Number Voip"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Balance.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Balance"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique SID identifier of the Account.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Balance"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Balance"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Calls.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Call resource(s) to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call"
					]
				}
			}
		},
		{
			"displayName": "To",
			"name": "To",
			"description": "Only show calls made to this phone number, SIP address, Client identifier or SIM SID.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "To",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call"
					]
				}
			}
		},
		{
			"displayName": "From",
			"name": "From",
			"description": "Only include calls from this phone number, SIP address, Client identifier or SIM SID.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "From",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call"
					]
				}
			}
		},
		{
			"displayName": "Parent Call Sid",
			"name": "ParentCallSid",
			"description": "Only include calls spawned by calls with this SID.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ParentCallSid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "Status",
			"description": "The status of the calls to include. Can be: `queued`, `ringing`, `in-progress`, `canceled`, `completed`, `failed`, `busy`, or `no-answer`.",
			"default": "queued",
			"type": "options",
			"options": [
				{
					"name": "Queued",
					"value": "queued"
				},
				{
					"name": "Ringing",
					"value": "ringing"
				},
				{
					"name": "In Progress",
					"value": "in-progress"
				},
				{
					"name": "Completed",
					"value": "completed"
				},
				{
					"name": "Busy",
					"value": "busy"
				},
				{
					"name": "Failed",
					"value": "failed"
				},
				{
					"name": "No Answer",
					"value": "no-answer"
				},
				{
					"name": "Canceled",
					"value": "canceled"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call"
					]
				}
			}
		},
		{
			"displayName": "Start Time",
			"name": "StartTime",
			"description": "Only include calls that started on this date. Specify a date as `YYYY-MM-DD` in GMT, for example: `2009-07-06`, to read only calls that started on this date. You can also specify an inequality, such as `StartTime<=YYYY-MM-DD`, to read calls that started on or before midnight of this date, and `StartTime>=YYYY-MM-DD` to read calls that started on or after midnight of this date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StartTime",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call"
					]
				}
			}
		},
		{
			"displayName": "Start Time",
			"name": "StartTime%3C",
			"description": "Only include calls that started on this date. Specify a date as `YYYY-MM-DD` in GMT, for example: `2009-07-06`, to read only calls that started on this date. You can also specify an inequality, such as `StartTime<=YYYY-MM-DD`, to read calls that started on or before midnight of this date, and `StartTime>=YYYY-MM-DD` to read calls that started on or after midnight of this date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StartTime<",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call"
					]
				}
			}
		},
		{
			"displayName": "Start Time",
			"name": "StartTime%3E",
			"description": "Only include calls that started on this date. Specify a date as `YYYY-MM-DD` in GMT, for example: `2009-07-06`, to read only calls that started on this date. You can also specify an inequality, such as `StartTime<=YYYY-MM-DD`, to read calls that started on or before midnight of this date, and `StartTime>=YYYY-MM-DD` to read calls that started on or after midnight of this date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StartTime>",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call"
					]
				}
			}
		},
		{
			"displayName": "End Time",
			"name": "EndTime",
			"description": "Only include calls that ended on this date. Specify a date as `YYYY-MM-DD` in GMT, for example: `2009-07-06`, to read only calls that ended on this date. You can also specify an inequality, such as `EndTime<=YYYY-MM-DD`, to read calls that ended on or before midnight of this date, and `EndTime>=YYYY-MM-DD` to read calls that ended on or after midnight of this date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EndTime",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call"
					]
				}
			}
		},
		{
			"displayName": "End Time",
			"name": "EndTime%3C",
			"description": "Only include calls that ended on this date. Specify a date as `YYYY-MM-DD` in GMT, for example: `2009-07-06`, to read only calls that ended on this date. You can also specify an inequality, such as `EndTime<=YYYY-MM-DD`, to read calls that ended on or before midnight of this date, and `EndTime>=YYYY-MM-DD` to read calls that ended on or after midnight of this date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EndTime<",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call"
					]
				}
			}
		},
		{
			"displayName": "End Time",
			"name": "EndTime%3E",
			"description": "Only include calls that ended on this date. Specify a date as `YYYY-MM-DD` in GMT, for example: `2009-07-06`, to read only calls that ended on this date. You can also specify an inequality, such as `EndTime<=YYYY-MM-DD`, to read calls that ended on or before midnight of this date, and `EndTime>=YYYY-MM-DD` to read calls that ended on or after midnight of this date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EndTime>",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Calls.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Call"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that will create the resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Call"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Calls.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Call"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Call"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Calls/FeedbackSummary.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Call Feedback Summary"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the [Account](https://www.twilio.com/docs/iam/api/account) responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Call Feedback Summary"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Calls/FeedbackSummary.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Call Feedback Summary"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Call Feedback Summary"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/Calls/FeedbackSummary/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Call Feedback Summary"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the [Account](https://www.twilio.com/docs/iam/api/account) responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Call Feedback Summary"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "A 34 character string that uniquely identifies this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Call Feedback Summary"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Call Feedback Summary"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Calls/FeedbackSummary/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Call Feedback Summary"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the [Account](https://www.twilio.com/docs/iam/api/account) responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Call Feedback Summary"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "A 34 character string that uniquely identifies this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Call Feedback Summary"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Call Feedback Summary"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Events.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Event"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique SID identifier of the Account.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Event"
					]
				}
			}
		},
		{
			"displayName": "Call Sid",
			"name": "CallSid",
			"required": true,
			"description": "The unique SID identifier of the Call.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Event"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Event"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Event"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Event"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Event"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Feedback.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Call Feedback"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the [Account](https://www.twilio.com/docs/iam/api/account) responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Call Feedback"
					]
				}
			}
		},
		{
			"displayName": "Call Sid",
			"name": "CallSid",
			"required": true,
			"description": "The call sid that uniquely identifies the call",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Call Feedback"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Call Feedback"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Feedback.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Call Feedback"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the [Account](https://www.twilio.com/docs/iam/api/account) responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Call Feedback"
					]
				}
			}
		},
		{
			"displayName": "Call Sid",
			"name": "CallSid",
			"required": true,
			"description": "The call sid that uniquely identifies the call",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Call Feedback"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Feedback.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Call Feedback"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Call Feedback"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Notifications.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Notification"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Call Notification resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Notification"
					]
				}
			}
		},
		{
			"displayName": "Call Sid",
			"name": "CallSid",
			"required": true,
			"description": "The [Call](https://www.twilio.com/docs/voice/api/call-resource) SID of the Call Notification resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Notification"
					]
				}
			}
		},
		{
			"displayName": "Log",
			"name": "Log",
			"description": "Only read notifications of the specified log level. Can be:  `0` to read only ERROR notifications or `1` to read only WARNING notifications. By default, all notifications are read.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Log",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Notification"
					]
				}
			}
		},
		{
			"displayName": "Message Date",
			"name": "MessageDate",
			"description": "Only show notifications for the specified date, formatted as `YYYY-MM-DD`. You can also specify an inequality, such as `<=YYYY-MM-DD` for messages logged at or before midnight on a date, or `>=YYYY-MM-DD` for messages logged at or after midnight on a date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MessageDate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Notification"
					]
				}
			}
		},
		{
			"displayName": "Message Date",
			"name": "MessageDate%3C",
			"description": "Only show notifications for the specified date, formatted as `YYYY-MM-DD`. You can also specify an inequality, such as `<=YYYY-MM-DD` for messages logged at or before midnight on a date, or `>=YYYY-MM-DD` for messages logged at or after midnight on a date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MessageDate<",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Notification"
					]
				}
			}
		},
		{
			"displayName": "Message Date",
			"name": "MessageDate%3E",
			"description": "Only show notifications for the specified date, formatted as `YYYY-MM-DD`. You can also specify an inequality, such as `<=YYYY-MM-DD` for messages logged at or before midnight on a date, or `>=YYYY-MM-DD` for messages logged at or after midnight on a date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MessageDate>",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Notification"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Notification"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Notification"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Notification"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Notification"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Notifications/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Call Notification"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Call Notification resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Call Notification"
					]
				}
			}
		},
		{
			"displayName": "Call Sid",
			"name": "CallSid",
			"required": true,
			"description": "The [Call](https://www.twilio.com/docs/voice/api/call-resource) SID of the Call Notification resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Call Notification"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Call Notification resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Call Notification"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Call Notification"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Payments.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Payments"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that will create the resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Payments"
					]
				}
			}
		},
		{
			"displayName": "Call Sid",
			"name": "CallSid",
			"required": true,
			"description": "The SID of the call that will create the resource. Call leg associated with this sid is expected to provide payment information thru DTMF.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Payments"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Payments.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Payments"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Payments"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Payments/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Payments"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that will update the resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Payments"
					]
				}
			}
		},
		{
			"displayName": "Call Sid",
			"name": "CallSid",
			"required": true,
			"description": "The SID of the call that will update the resource. This should be the same call sid that was used to create payments resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Payments"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of Payments session that needs to be updated.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Payments"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Payments/{Sid}.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Payments"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Payments"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Recordings.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Recording"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Recording resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Recording"
					]
				}
			}
		},
		{
			"displayName": "Call Sid",
			"name": "CallSid",
			"required": true,
			"description": "The [Call](https://www.twilio.com/docs/voice/api/call-resource) SID of the resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Recording"
					]
				}
			}
		},
		{
			"displayName": "Date Created",
			"name": "DateCreated",
			"description": "The `date_created` value, specified as `YYYY-MM-DD`, of the resources to read. You can also specify inequality: `DateCreated<=YYYY-MM-DD` will return recordings generated at or before midnight on a given date, and `DateCreated>=YYYY-MM-DD` returns recordings generated at or after midnight on a date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DateCreated",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Recording"
					]
				}
			}
		},
		{
			"displayName": "Date Created",
			"name": "DateCreated%3C",
			"description": "The `date_created` value, specified as `YYYY-MM-DD`, of the resources to read. You can also specify inequality: `DateCreated<=YYYY-MM-DD` will return recordings generated at or before midnight on a given date, and `DateCreated>=YYYY-MM-DD` returns recordings generated at or after midnight on a date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DateCreated<",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Recording"
					]
				}
			}
		},
		{
			"displayName": "Date Created",
			"name": "DateCreated%3E",
			"description": "The `date_created` value, specified as `YYYY-MM-DD`, of the resources to read. You can also specify inequality: `DateCreated<=YYYY-MM-DD` will return recordings generated at or before midnight on a given date, and `DateCreated>=YYYY-MM-DD` returns recordings generated at or after midnight on a date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DateCreated>",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Recording"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Recording"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Recording"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Recording"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Call Recording"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Recordings.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Call Recording"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that will create the resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Call Recording"
					]
				}
			}
		},
		{
			"displayName": "Call Sid",
			"name": "CallSid",
			"required": true,
			"description": "The SID of the [Call](https://www.twilio.com/docs/voice/api/call-resource) to associate the resource with.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Call Recording"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Recordings.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Call Recording"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Call Recording"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Recordings/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Call Recording"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Recording resources to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Call Recording"
					]
				}
			}
		},
		{
			"displayName": "Call Sid",
			"name": "CallSid",
			"required": true,
			"description": "The [Call](https://www.twilio.com/docs/voice/api/call-resource) SID of the resources to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Call Recording"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Recording resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Call Recording"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Call Recording"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Recordings/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Call Recording"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Recording resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Call Recording"
					]
				}
			}
		},
		{
			"displayName": "Call Sid",
			"name": "CallSid",
			"required": true,
			"description": "The [Call](https://www.twilio.com/docs/voice/api/call-resource) SID of the resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Call Recording"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Recording resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Call Recording"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Call Recording"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Recordings/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Call Recording"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Recording resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Call Recording"
					]
				}
			}
		},
		{
			"displayName": "Call Sid",
			"name": "CallSid",
			"required": true,
			"description": "The [Call](https://www.twilio.com/docs/voice/api/call-resource) SID of the resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Call Recording"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Recording resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Call Recording"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Recordings/{Sid}.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Call Recording"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Call Recording"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Siprec.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Siprec"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created this Siprec resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Siprec"
					]
				}
			}
		},
		{
			"displayName": "Call Sid",
			"name": "CallSid",
			"required": true,
			"description": "The SID of the [Call](https://www.twilio.com/docs/voice/api/call-resource) the Siprec resource is associated with.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Siprec"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Siprec.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Siprec"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Siprec"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Siprec/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Siprec"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created this Siprec resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Siprec"
					]
				}
			}
		},
		{
			"displayName": "Call Sid",
			"name": "CallSid",
			"required": true,
			"description": "The SID of the [Call](https://www.twilio.com/docs/voice/api/call-resource) the Siprec resource is associated with.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Siprec"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Siprec resource, or the `name` used when creating the resource",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Siprec"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Siprec/{Sid}.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Siprec"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Siprec"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Streams.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Stream"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created this Stream resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Stream"
					]
				}
			}
		},
		{
			"displayName": "Call Sid",
			"name": "CallSid",
			"required": true,
			"description": "The SID of the [Call](https://www.twilio.com/docs/voice/api/call-resource) the Stream resource is associated with.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Stream"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Streams.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Stream"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Stream"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Streams/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Stream"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created this Stream resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Stream"
					]
				}
			}
		},
		{
			"displayName": "Call Sid",
			"name": "CallSid",
			"required": true,
			"description": "The SID of the [Call](https://www.twilio.com/docs/voice/api/call-resource) the Stream resource is associated with.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Stream"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Stream resource, or the `name` used when creating the resource",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Stream"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Streams/{Sid}.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Stream"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Stream"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/UserDefinedMessageSubscriptions.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Defined Message Subscription"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that subscribed to the User Defined Messages.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Defined Message Subscription"
					]
				}
			}
		},
		{
			"displayName": "Call Sid",
			"name": "CallSid",
			"required": true,
			"description": "The SID of the [Call](https://www.twilio.com/docs/voice/api/call-resource) the User Defined Messages subscription is associated with. This refers to the Call SID that is producing the user defined messages.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Defined Message Subscription"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/UserDefinedMessageSubscriptions.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Defined Message Subscription"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Defined Message Subscription"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/UserDefinedMessageSubscriptions/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Defined Message Subscription"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that subscribed to the User Defined Messages.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Defined Message Subscription"
					]
				}
			}
		},
		{
			"displayName": "Call Sid",
			"name": "CallSid",
			"required": true,
			"description": "The SID of the [Call](https://www.twilio.com/docs/voice/api/call-resource) the User Defined Message Subscription is associated with. This refers to the Call SID that is producing the User Defined Messages.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Defined Message Subscription"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID that uniquely identifies this User Defined Message Subscription.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Defined Message Subscription"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Defined Message Subscription"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/UserDefinedMessages.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Defined Message"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created User Defined Message.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Defined Message"
					]
				}
			}
		},
		{
			"displayName": "Call Sid",
			"name": "CallSid",
			"required": true,
			"description": "The SID of the [Call](https://www.twilio.com/docs/voice/api/call-resource) the User Defined Message is associated with.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Defined Message"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/UserDefinedMessages.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Defined Message"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Defined Message"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/Calls/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Call"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Call resource(s) to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Call"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided Call SID that uniquely identifies the Call resource to delete",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Call"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Call"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Calls/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Call"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Call resource(s) to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Call"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Call resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Call"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Call"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Calls/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Call"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Call resource(s) to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Call"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Call resource to update",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Call"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Calls/{Sid}.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Call"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Call"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Conferences.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Conference"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Conference resource(s) to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Conference"
					]
				}
			}
		},
		{
			"displayName": "Date Created",
			"name": "DateCreated",
			"description": "The `date_created` value, specified as `YYYY-MM-DD`, of the resources to read. To read conferences that started on or before midnight on a date, use `<=YYYY-MM-DD`, and to specify  conferences that started on or after midnight on a date, use `>=YYYY-MM-DD`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DateCreated",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Conference"
					]
				}
			}
		},
		{
			"displayName": "Date Created",
			"name": "DateCreated%3C",
			"description": "The `date_created` value, specified as `YYYY-MM-DD`, of the resources to read. To read conferences that started on or before midnight on a date, use `<=YYYY-MM-DD`, and to specify  conferences that started on or after midnight on a date, use `>=YYYY-MM-DD`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DateCreated<",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Conference"
					]
				}
			}
		},
		{
			"displayName": "Date Created",
			"name": "DateCreated%3E",
			"description": "The `date_created` value, specified as `YYYY-MM-DD`, of the resources to read. To read conferences that started on or before midnight on a date, use `<=YYYY-MM-DD`, and to specify  conferences that started on or after midnight on a date, use `>=YYYY-MM-DD`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DateCreated>",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Conference"
					]
				}
			}
		},
		{
			"displayName": "Date Updated",
			"name": "DateUpdated",
			"description": "The `date_updated` value, specified as `YYYY-MM-DD`, of the resources to read. To read conferences that were last updated on or before midnight on a date, use `<=YYYY-MM-DD`, and to specify conferences that were last updated on or after midnight on a given date, use  `>=YYYY-MM-DD`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DateUpdated",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Conference"
					]
				}
			}
		},
		{
			"displayName": "Date Updated",
			"name": "DateUpdated%3C",
			"description": "The `date_updated` value, specified as `YYYY-MM-DD`, of the resources to read. To read conferences that were last updated on or before midnight on a date, use `<=YYYY-MM-DD`, and to specify conferences that were last updated on or after midnight on a given date, use  `>=YYYY-MM-DD`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DateUpdated<",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Conference"
					]
				}
			}
		},
		{
			"displayName": "Date Updated",
			"name": "DateUpdated%3E",
			"description": "The `date_updated` value, specified as `YYYY-MM-DD`, of the resources to read. To read conferences that were last updated on or before midnight on a date, use `<=YYYY-MM-DD`, and to specify conferences that were last updated on or after midnight on a given date, use  `>=YYYY-MM-DD`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DateUpdated>",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Conference"
					]
				}
			}
		},
		{
			"displayName": "Friendly Name",
			"name": "FriendlyName",
			"description": "The string that identifies the Conference resources to read.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "FriendlyName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Conference"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "Status",
			"description": "The status of the resources to read. Can be: `init`, `in-progress`, or `completed`.",
			"default": "init",
			"type": "options",
			"options": [
				{
					"name": "Init",
					"value": "init"
				},
				{
					"name": "In Progress",
					"value": "in-progress"
				},
				{
					"name": "Completed",
					"value": "completed"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Conference"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Conference"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Conference"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Conference"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Conference"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Conferences/{ConferenceSid}/Participants.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Participant"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Participant resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Participant"
					]
				}
			}
		},
		{
			"displayName": "Conference Sid",
			"name": "ConferenceSid",
			"required": true,
			"description": "The SID of the conference with the participants to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Participant"
					]
				}
			}
		},
		{
			"displayName": "Muted",
			"name": "Muted",
			"description": "Whether to return only participants that are muted. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "Muted",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Participant"
					]
				}
			}
		},
		{
			"displayName": "Hold",
			"name": "Hold",
			"description": "Whether to return only participants that are on hold. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "Hold",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Participant"
					]
				}
			}
		},
		{
			"displayName": "Coaching",
			"name": "Coaching",
			"description": "Whether to return only participants who are coaching another call. Can be: `true` or `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "Coaching",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Participant"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Participant"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Participant"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Participant"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Participant"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Conferences/{ConferenceSid}/Participants.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Participant"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that will create the resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Participant"
					]
				}
			}
		},
		{
			"displayName": "Conference Sid",
			"name": "ConferenceSid",
			"required": true,
			"description": "The SID of the participant's conference.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Participant"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Conferences/{ConferenceSid}/Participants.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Participant"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Participant"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/Conferences/{ConferenceSid}/Participants/{CallSid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Participant"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Participant resources to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Participant"
					]
				}
			}
		},
		{
			"displayName": "Conference Sid",
			"name": "ConferenceSid",
			"required": true,
			"description": "The SID of the conference with the participants to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Participant"
					]
				}
			}
		},
		{
			"displayName": "Call Sid",
			"name": "CallSid",
			"required": true,
			"description": "The [Call](https://www.twilio.com/docs/voice/api/call-resource) SID or label of the participant to delete. Non URL safe characters in a label must be percent encoded, for example, a space character is represented as %20.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Participant"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Participant"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Conferences/{ConferenceSid}/Participants/{CallSid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Participant"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Participant resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Participant"
					]
				}
			}
		},
		{
			"displayName": "Conference Sid",
			"name": "ConferenceSid",
			"required": true,
			"description": "The SID of the conference with the participant to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Participant"
					]
				}
			}
		},
		{
			"displayName": "Call Sid",
			"name": "CallSid",
			"required": true,
			"description": "The [Call](https://www.twilio.com/docs/voice/api/call-resource) SID or label of the participant to fetch. Non URL safe characters in a label must be percent encoded, for example, a space character is represented as %20.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Participant"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Participant"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Conferences/{ConferenceSid}/Participants/{CallSid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Participant"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Participant resources to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Participant"
					]
				}
			}
		},
		{
			"displayName": "Conference Sid",
			"name": "ConferenceSid",
			"required": true,
			"description": "The SID of the conference with the participant to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Participant"
					]
				}
			}
		},
		{
			"displayName": "Call Sid",
			"name": "CallSid",
			"required": true,
			"description": "The [Call](https://www.twilio.com/docs/voice/api/call-resource) SID or label of the participant to update. Non URL safe characters in a label must be percent encoded, for example, a space character is represented as %20.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Participant"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Conferences/{ConferenceSid}/Participants/{CallSid}.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Participant"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Participant"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Conferences/{ConferenceSid}/Recordings.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Conference Recording"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Conference Recording resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Conference Recording"
					]
				}
			}
		},
		{
			"displayName": "Conference Sid",
			"name": "ConferenceSid",
			"required": true,
			"description": "The Conference SID that identifies the conference associated with the recording to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Conference Recording"
					]
				}
			}
		},
		{
			"displayName": "Date Created",
			"name": "DateCreated",
			"description": "The `date_created` value, specified as `YYYY-MM-DD`, of the resources to read. You can also specify inequality: `DateCreated<=YYYY-MM-DD` will return recordings generated at or before midnight on a given date, and `DateCreated>=YYYY-MM-DD` returns recordings generated at or after midnight on a date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DateCreated",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Conference Recording"
					]
				}
			}
		},
		{
			"displayName": "Date Created",
			"name": "DateCreated%3C",
			"description": "The `date_created` value, specified as `YYYY-MM-DD`, of the resources to read. You can also specify inequality: `DateCreated<=YYYY-MM-DD` will return recordings generated at or before midnight on a given date, and `DateCreated>=YYYY-MM-DD` returns recordings generated at or after midnight on a date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DateCreated<",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Conference Recording"
					]
				}
			}
		},
		{
			"displayName": "Date Created",
			"name": "DateCreated%3E",
			"description": "The `date_created` value, specified as `YYYY-MM-DD`, of the resources to read. You can also specify inequality: `DateCreated<=YYYY-MM-DD` will return recordings generated at or before midnight on a given date, and `DateCreated>=YYYY-MM-DD` returns recordings generated at or after midnight on a date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DateCreated>",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Conference Recording"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Conference Recording"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Conference Recording"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Conference Recording"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Conference Recording"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/Conferences/{ConferenceSid}/Recordings/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Conference Recording"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Conference Recording resources to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Conference Recording"
					]
				}
			}
		},
		{
			"displayName": "Conference Sid",
			"name": "ConferenceSid",
			"required": true,
			"description": "The Conference SID that identifies the conference associated with the recording to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Conference Recording"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Conference Recording resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Conference Recording"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Conference Recording"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Conferences/{ConferenceSid}/Recordings/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Conference Recording"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Conference Recording resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Conference Recording"
					]
				}
			}
		},
		{
			"displayName": "Conference Sid",
			"name": "ConferenceSid",
			"required": true,
			"description": "The Conference SID that identifies the conference associated with the recording to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Conference Recording"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Conference Recording resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Conference Recording"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Conference Recording"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Conferences/{ConferenceSid}/Recordings/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Conference Recording"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Conference Recording resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Conference Recording"
					]
				}
			}
		},
		{
			"displayName": "Conference Sid",
			"name": "ConferenceSid",
			"required": true,
			"description": "The Conference SID that identifies the conference associated with the recording to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Conference Recording"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Conference Recording resource to update. Use `Twilio.CURRENT` to reference the current active recording.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Conference Recording"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Conferences/{ConferenceSid}/Recordings/{Sid}.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Conference Recording"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Conference Recording"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Conferences/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Conference"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Conference resource(s) to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Conference"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Conference resource to fetch",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Conference"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Conference"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Conferences/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Conference"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Conference resource(s) to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Conference"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Conference resource to update",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Conference"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Conferences/{Sid}.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Conference"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Conference"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/ConnectApps.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connect App"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the ConnectApp resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connect App"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connect App"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connect App"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connect App"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connect App"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/ConnectApps/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connect App"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the ConnectApp resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connect App"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the ConnectApp resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connect App"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connect App"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/ConnectApps/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Connect App"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the ConnectApp resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Connect App"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the ConnectApp resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Connect App"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Connect App"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/ConnectApps/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connect App"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the ConnectApp resources to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connect App"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the ConnectApp resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connect App"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/ConnectApps/{Sid}.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connect App"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connect App"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the IncomingPhoneNumber resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Beta",
			"name": "Beta",
			"description": "Whether to include phone numbers new to the Twilio platform. Can be: `true` or `false` and the default is `true`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "Beta",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Friendly Name",
			"name": "FriendlyName",
			"description": "A string that identifies the IncomingPhoneNumber resources to read.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "FriendlyName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Phone Number",
			"name": "PhoneNumber",
			"description": "The phone numbers of the IncomingPhoneNumber resources to read. You can specify partial numbers and use '*' as a wildcard for any digit.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PhoneNumber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Origin",
			"name": "Origin",
			"description": "Whether to include phone numbers based on their origin. Can be: `twilio` or `hosted`. By default, phone numbers of all origin are included.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Origin",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Incoming Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that will create the resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Incoming Phone Number"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Incoming Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Incoming Phone Number"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/Local.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Beta",
			"name": "Beta",
			"description": "Whether to include phone numbers new to the Twilio platform. Can be: `true` or `false` and the default is `true`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "Beta",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Friendly Name",
			"name": "FriendlyName",
			"description": "A string that identifies the resources to read.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "FriendlyName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Phone Number",
			"name": "PhoneNumber",
			"description": "The phone numbers of the IncomingPhoneNumber resources to read. You can specify partial numbers and use '*' as a wildcard for any digit.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PhoneNumber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Origin",
			"name": "Origin",
			"description": "Whether to include phone numbers based on their origin. Can be: `twilio` or `hosted`. By default, phone numbers of all origin are included.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Origin",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/Local.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Incoming Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that will create the resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Incoming Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/Local.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Incoming Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Incoming Phone Number Local"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/Mobile.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Beta",
			"name": "Beta",
			"description": "Whether to include phone numbers new to the Twilio platform. Can be: `true` or `false` and the default is `true`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "Beta",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Friendly Name",
			"name": "FriendlyName",
			"description": "A string that identifies the resources to read.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "FriendlyName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Phone Number",
			"name": "PhoneNumber",
			"description": "The phone numbers of the IncomingPhoneNumber resources to read. You can specify partial numbers and use '*' as a wildcard for any digit.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PhoneNumber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Origin",
			"name": "Origin",
			"description": "Whether to include phone numbers based on their origin. Can be: `twilio` or `hosted`. By default, phone numbers of all origin are included.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Origin",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/Mobile.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Incoming Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that will create the resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Incoming Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/Mobile.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Incoming Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Incoming Phone Number Mobile"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/TollFree.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Beta",
			"name": "Beta",
			"description": "Whether to include phone numbers new to the Twilio platform. Can be: `true` or `false` and the default is `true`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "Beta",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Friendly Name",
			"name": "FriendlyName",
			"description": "A string that identifies the resources to read.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "FriendlyName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Phone Number",
			"name": "PhoneNumber",
			"description": "The phone numbers of the IncomingPhoneNumber resources to read. You can specify partial numbers and use '*' as a wildcard for any digit.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PhoneNumber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Origin",
			"name": "Origin",
			"description": "Whether to include phone numbers based on their origin. Can be: `twilio` or `hosted`. By default, phone numbers of all origin are included.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Origin",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/TollFree.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Incoming Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that will create the resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Incoming Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/TollFree.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Incoming Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Incoming Phone Number Toll Free"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/{ResourceSid}/AssignedAddOns.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Assigned Add On"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Assigned Add On"
					]
				}
			}
		},
		{
			"displayName": "Resource Sid",
			"name": "ResourceSid",
			"required": true,
			"description": "The SID of the Phone Number to which the Add-on is assigned.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Assigned Add On"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Assigned Add On"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Assigned Add On"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Assigned Add On"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Assigned Add On"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/{ResourceSid}/AssignedAddOns.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Incoming Phone Number Assigned Add On"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that will create the resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Incoming Phone Number Assigned Add On"
					]
				}
			}
		},
		{
			"displayName": "Resource Sid",
			"name": "ResourceSid",
			"required": true,
			"description": "The SID of the Phone Number to assign the Add-on.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Incoming Phone Number Assigned Add On"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/{ResourceSid}/AssignedAddOns.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Incoming Phone Number Assigned Add On"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Incoming Phone Number Assigned Add On"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/{ResourceSid}/AssignedAddOns/{AssignedAddOnSid}/Extensions.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Assigned Add On Extension"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Assigned Add On Extension"
					]
				}
			}
		},
		{
			"displayName": "Resource Sid",
			"name": "ResourceSid",
			"required": true,
			"description": "The SID of the Phone Number to which the Add-on is assigned.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Assigned Add On Extension"
					]
				}
			}
		},
		{
			"displayName": "Assigned Add On Sid",
			"name": "AssignedAddOnSid",
			"required": true,
			"description": "The SID that uniquely identifies the assigned Add-on installation.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Assigned Add On Extension"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Assigned Add On Extension"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Assigned Add On Extension"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Assigned Add On Extension"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Incoming Phone Number Assigned Add On Extension"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/{ResourceSid}/AssignedAddOns/{AssignedAddOnSid}/Extensions/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Incoming Phone Number Assigned Add On Extension"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Incoming Phone Number Assigned Add On Extension"
					]
				}
			}
		},
		{
			"displayName": "Resource Sid",
			"name": "ResourceSid",
			"required": true,
			"description": "The SID of the Phone Number to which the Add-on is assigned.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Incoming Phone Number Assigned Add On Extension"
					]
				}
			}
		},
		{
			"displayName": "Assigned Add On Sid",
			"name": "AssignedAddOnSid",
			"required": true,
			"description": "The SID that uniquely identifies the assigned Add-on installation.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Incoming Phone Number Assigned Add On Extension"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Incoming Phone Number Assigned Add On Extension"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Incoming Phone Number Assigned Add On Extension"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/{ResourceSid}/AssignedAddOns/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Incoming Phone Number Assigned Add On"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the resources to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Incoming Phone Number Assigned Add On"
					]
				}
			}
		},
		{
			"displayName": "Resource Sid",
			"name": "ResourceSid",
			"required": true,
			"description": "The SID of the Phone Number to which the Add-on is assigned.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Incoming Phone Number Assigned Add On"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Incoming Phone Number Assigned Add On"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Incoming Phone Number Assigned Add On"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/{ResourceSid}/AssignedAddOns/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Incoming Phone Number Assigned Add On"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Incoming Phone Number Assigned Add On"
					]
				}
			}
		},
		{
			"displayName": "Resource Sid",
			"name": "ResourceSid",
			"required": true,
			"description": "The SID of the Phone Number to which the Add-on is assigned.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Incoming Phone Number Assigned Add On"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Incoming Phone Number Assigned Add On"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Incoming Phone Number Assigned Add On"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Incoming Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the IncomingPhoneNumber resources to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Incoming Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the IncomingPhoneNumber resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Incoming Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Incoming Phone Number"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Incoming Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the IncomingPhoneNumber resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Incoming Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the IncomingPhoneNumber resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Incoming Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Incoming Phone Number"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Incoming Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the IncomingPhoneNumber resource to update.  For more information, see [Exchanging Numbers Between Subaccounts](https://www.twilio.com/docs/iam/api/subaccounts#exchanging-numbers).",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Incoming Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the IncomingPhoneNumber resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Incoming Phone Number"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/{Sid}.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Incoming Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Incoming Phone Number"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Keys.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Key"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Key resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Key"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Key"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Key"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Key"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Key"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Keys.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create New Key"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that will be responsible for the new Key resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create New Key"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Keys.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create New Key"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create New Key"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/Keys/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Key"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Key resources to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Key"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Key resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Key"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Key"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Keys/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Key"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Key resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Key"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Key resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Key"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Key"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Keys/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Key"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Key resources to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Key"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Key resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Key"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Keys/{Sid}.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Key"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Key"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Messages.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Message"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Message resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Message"
					]
				}
			}
		},
		{
			"displayName": "To",
			"name": "To",
			"description": "Read messages sent to only this phone number.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "To",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Message"
					]
				}
			}
		},
		{
			"displayName": "From",
			"name": "From",
			"description": "Read messages sent from only this phone number or alphanumeric sender ID.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "From",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Message"
					]
				}
			}
		},
		{
			"displayName": "Date Sent",
			"name": "DateSent",
			"description": "The date of the messages to show. Specify a date as `YYYY-MM-DD` in GMT to read only messages sent on this date. For example: `2009-07-06`. You can also specify an inequality, such as `DateSent<=YYYY-MM-DD`, to read messages sent on or before midnight on a date, and `DateSent>=YYYY-MM-DD` to read messages sent on or after midnight on a date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DateSent",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Message"
					]
				}
			}
		},
		{
			"displayName": "Date Sent",
			"name": "DateSent%3C",
			"description": "The date of the messages to show. Specify a date as `YYYY-MM-DD` in GMT to read only messages sent on this date. For example: `2009-07-06`. You can also specify an inequality, such as `DateSent<=YYYY-MM-DD`, to read messages sent on or before midnight on a date, and `DateSent>=YYYY-MM-DD` to read messages sent on or after midnight on a date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DateSent<",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Message"
					]
				}
			}
		},
		{
			"displayName": "Date Sent",
			"name": "DateSent%3E",
			"description": "The date of the messages to show. Specify a date as `YYYY-MM-DD` in GMT to read only messages sent on this date. For example: `2009-07-06`. You can also specify an inequality, such as `DateSent<=YYYY-MM-DD`, to read messages sent on or before midnight on a date, and `DateSent>=YYYY-MM-DD` to read messages sent on or after midnight on a date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DateSent>",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Message"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Message"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Message"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Message"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Message"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Messages.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Message"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that will create the resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Message"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Messages.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Message"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Message"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Messages/{MessageSid}/Feedback.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Message Feedback"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that will create the resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Message Feedback"
					]
				}
			}
		},
		{
			"displayName": "Message Sid",
			"name": "MessageSid",
			"required": true,
			"description": "The SID of the Message resource for which the feedback was provided.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Message Feedback"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Messages/{MessageSid}/Feedback.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Message Feedback"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Message Feedback"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Messages/{MessageSid}/Media.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Media"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Media resource(s) to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Media"
					]
				}
			}
		},
		{
			"displayName": "Message Sid",
			"name": "MessageSid",
			"required": true,
			"description": "The SID of the Message resource that this Media resource belongs to.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Media"
					]
				}
			}
		},
		{
			"displayName": "Date Created",
			"name": "DateCreated",
			"description": "Only include media that was created on this date. Specify a date as `YYYY-MM-DD` in GMT, for example: `2009-07-06`, to read media that was created on this date. You can also specify an inequality, such as `StartTime<=YYYY-MM-DD`, to read media that was created on or before midnight of this date, and `StartTime>=YYYY-MM-DD` to read media that was created on or after midnight of this date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DateCreated",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Media"
					]
				}
			}
		},
		{
			"displayName": "Date Created",
			"name": "DateCreated%3C",
			"description": "Only include media that was created on this date. Specify a date as `YYYY-MM-DD` in GMT, for example: `2009-07-06`, to read media that was created on this date. You can also specify an inequality, such as `StartTime<=YYYY-MM-DD`, to read media that was created on or before midnight of this date, and `StartTime>=YYYY-MM-DD` to read media that was created on or after midnight of this date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DateCreated<",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Media"
					]
				}
			}
		},
		{
			"displayName": "Date Created",
			"name": "DateCreated%3E",
			"description": "Only include media that was created on this date. Specify a date as `YYYY-MM-DD` in GMT, for example: `2009-07-06`, to read media that was created on this date. You can also specify an inequality, such as `StartTime<=YYYY-MM-DD`, to read media that was created on or before midnight of this date, and `StartTime>=YYYY-MM-DD` to read media that was created on or after midnight of this date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DateCreated>",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Media"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Media"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Media"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Media"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Media"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/Messages/{MessageSid}/Media/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Media"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Media resource(s) to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Media"
					]
				}
			}
		},
		{
			"displayName": "Message Sid",
			"name": "MessageSid",
			"required": true,
			"description": "The SID of the Message resource that this Media resource belongs to.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Media"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Media resource to delete",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Media"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Media"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Messages/{MessageSid}/Media/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Media"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Media resource(s) to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Media"
					]
				}
			}
		},
		{
			"displayName": "Message Sid",
			"name": "MessageSid",
			"required": true,
			"description": "The SID of the Message resource that this Media resource belongs to.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Media"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Media resource to fetch",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Media"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Media"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/Messages/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Message"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Message resources to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Message"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Message resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Message"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Message"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Messages/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Message"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Message resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Message"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Message resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Message"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Message"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Messages/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Message"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Message resources to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Message"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Message resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Message"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Messages/{Sid}.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Message"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Message"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Notifications.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Notification"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Notification resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Notification"
					]
				}
			}
		},
		{
			"displayName": "Log",
			"name": "Log",
			"description": "Only read notifications of the specified log level. Can be:  `0` to read only ERROR notifications or `1` to read only WARNING notifications. By default, all notifications are read.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Log",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Notification"
					]
				}
			}
		},
		{
			"displayName": "Message Date",
			"name": "MessageDate",
			"description": "Only show notifications for the specified date, formatted as `YYYY-MM-DD`. You can also specify an inequality, such as `<=YYYY-MM-DD` for messages logged at or before midnight on a date, or `>=YYYY-MM-DD` for messages logged at or after midnight on a date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MessageDate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Notification"
					]
				}
			}
		},
		{
			"displayName": "Message Date",
			"name": "MessageDate%3C",
			"description": "Only show notifications for the specified date, formatted as `YYYY-MM-DD`. You can also specify an inequality, such as `<=YYYY-MM-DD` for messages logged at or before midnight on a date, or `>=YYYY-MM-DD` for messages logged at or after midnight on a date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MessageDate<",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Notification"
					]
				}
			}
		},
		{
			"displayName": "Message Date",
			"name": "MessageDate%3E",
			"description": "Only show notifications for the specified date, formatted as `YYYY-MM-DD`. You can also specify an inequality, such as `<=YYYY-MM-DD` for messages logged at or before midnight on a date, or `>=YYYY-MM-DD` for messages logged at or after midnight on a date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MessageDate>",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Notification"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Notification"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Notification"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Notification"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Notification"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Notifications/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Notification"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Notification resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Notification"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Notification resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Notification"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Notification"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/OutgoingCallerIds.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Outgoing Caller Id"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the OutgoingCallerId resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Outgoing Caller Id"
					]
				}
			}
		},
		{
			"displayName": "Phone Number",
			"name": "PhoneNumber",
			"description": "The phone number of the OutgoingCallerId resources to read.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PhoneNumber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Outgoing Caller Id"
					]
				}
			}
		},
		{
			"displayName": "Friendly Name",
			"name": "FriendlyName",
			"description": "The string that identifies the OutgoingCallerId resources to read.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "FriendlyName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Outgoing Caller Id"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Outgoing Caller Id"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Outgoing Caller Id"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Outgoing Caller Id"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Outgoing Caller Id"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/OutgoingCallerIds.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Validation Request"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) responsible for the new caller ID resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Validation Request"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/OutgoingCallerIds.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Validation Request"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Validation Request"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/OutgoingCallerIds/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Outgoing Caller Id"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the OutgoingCallerId resources to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Outgoing Caller Id"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the OutgoingCallerId resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Outgoing Caller Id"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Outgoing Caller Id"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/OutgoingCallerIds/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Outgoing Caller Id"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the OutgoingCallerId resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Outgoing Caller Id"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the OutgoingCallerId resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Outgoing Caller Id"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Outgoing Caller Id"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/OutgoingCallerIds/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Outgoing Caller Id"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the OutgoingCallerId resources to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Outgoing Caller Id"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the OutgoingCallerId resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Outgoing Caller Id"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/OutgoingCallerIds/{Sid}.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Outgoing Caller Id"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Outgoing Caller Id"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Queues.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queue"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Queue resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queue"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queue"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queue"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queue"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queue"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Queues.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Queue"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that will create the resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Queue"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Queues.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Queue"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Queue"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Queues/{QueueSid}/Members.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Member"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Member resource(s) to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Member"
					]
				}
			}
		},
		{
			"displayName": "Queue Sid",
			"name": "QueueSid",
			"required": true,
			"description": "The SID of the Queue in which to find the members",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Member"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Member"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Member"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Member"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Member"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Queues/{QueueSid}/Members/{CallSid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Member"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Member resource(s) to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Member"
					]
				}
			}
		},
		{
			"displayName": "Queue Sid",
			"name": "QueueSid",
			"required": true,
			"description": "The SID of the Queue in which to find the members to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Member"
					]
				}
			}
		},
		{
			"displayName": "Call Sid",
			"name": "CallSid",
			"required": true,
			"description": "The [Call](https://www.twilio.com/docs/voice/api/call-resource) SID of the resource(s) to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Member"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Member"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Queues/{QueueSid}/Members/{CallSid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Member"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Member resource(s) to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Member"
					]
				}
			}
		},
		{
			"displayName": "Queue Sid",
			"name": "QueueSid",
			"required": true,
			"description": "The SID of the Queue in which to find the members to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Member"
					]
				}
			}
		},
		{
			"displayName": "Call Sid",
			"name": "CallSid",
			"required": true,
			"description": "The [Call](https://www.twilio.com/docs/voice/api/call-resource) SID of the resource(s) to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Member"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Queues/{QueueSid}/Members/{CallSid}.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Member"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Member"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/Queues/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Queue"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Queue resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Queue"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Queue resource to delete",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Queue"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Queue"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Queues/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Queue"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Queue resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Queue"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Queue resource to fetch",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Queue"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Queue"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Queues/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Queue resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Queue resource to update",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Queues/{Sid}.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Recordings.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Recording resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording"
					]
				}
			}
		},
		{
			"displayName": "Date Created",
			"name": "DateCreated",
			"description": "Only include recordings that were created on this date. Specify a date as `YYYY-MM-DD` in GMT, for example: `2009-07-06`, to read recordings that were created on this date. You can also specify an inequality, such as `DateCreated<=YYYY-MM-DD`, to read recordings that were created on or before midnight of this date, and `DateCreated>=YYYY-MM-DD` to read recordings that were created on or after midnight of this date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DateCreated",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording"
					]
				}
			}
		},
		{
			"displayName": "Date Created",
			"name": "DateCreated%3C",
			"description": "Only include recordings that were created on this date. Specify a date as `YYYY-MM-DD` in GMT, for example: `2009-07-06`, to read recordings that were created on this date. You can also specify an inequality, such as `DateCreated<=YYYY-MM-DD`, to read recordings that were created on or before midnight of this date, and `DateCreated>=YYYY-MM-DD` to read recordings that were created on or after midnight of this date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DateCreated<",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording"
					]
				}
			}
		},
		{
			"displayName": "Date Created",
			"name": "DateCreated%3E",
			"description": "Only include recordings that were created on this date. Specify a date as `YYYY-MM-DD` in GMT, for example: `2009-07-06`, to read recordings that were created on this date. You can also specify an inequality, such as `DateCreated<=YYYY-MM-DD`, to read recordings that were created on or before midnight of this date, and `DateCreated>=YYYY-MM-DD` to read recordings that were created on or after midnight of this date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DateCreated>",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording"
					]
				}
			}
		},
		{
			"displayName": "Call Sid",
			"name": "CallSid",
			"description": "The [Call](https://www.twilio.com/docs/voice/api/call-resource) SID of the resources to read.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "CallSid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording"
					]
				}
			}
		},
		{
			"displayName": "Conference Sid",
			"name": "ConferenceSid",
			"description": "The Conference SID that identifies the conference associated with the recording to read.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ConferenceSid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording"
					]
				}
			}
		},
		{
			"displayName": "Include Soft Deleted",
			"name": "IncludeSoftDeleted",
			"description": "A boolean parameter indicating whether to retrieve soft deleted recordings or not. Recordings metadata are kept after deletion for a retention period of 40 days.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "IncludeSoftDeleted",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Recordings/{RecordingSid}/Transcriptions.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording Transcription"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Transcription resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording Transcription"
					]
				}
			}
		},
		{
			"displayName": "Recording Sid",
			"name": "RecordingSid",
			"required": true,
			"description": "The SID of the [Recording](https://www.twilio.com/docs/voice/api/recording) that created the transcriptions to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording Transcription"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording Transcription"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording Transcription"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording Transcription"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording Transcription"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/Recordings/{RecordingSid}/Transcriptions/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Recording Transcription"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Transcription resources to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Recording Transcription"
					]
				}
			}
		},
		{
			"displayName": "Recording Sid",
			"name": "RecordingSid",
			"required": true,
			"description": "The SID of the [Recording](https://www.twilio.com/docs/voice/api/recording) that created the transcription to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Recording Transcription"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Transcription resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Recording Transcription"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Recording Transcription"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Recordings/{RecordingSid}/Transcriptions/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Recording Transcription"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Transcription resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Recording Transcription"
					]
				}
			}
		},
		{
			"displayName": "Recording Sid",
			"name": "RecordingSid",
			"required": true,
			"description": "The SID of the [Recording](https://www.twilio.com/docs/voice/api/recording) that created the transcription to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Recording Transcription"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Transcription resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Recording Transcription"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Recording Transcription"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Recordings/{ReferenceSid}/AddOnResults.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording Add On Result"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Recording AddOnResult resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording Add On Result"
					]
				}
			}
		},
		{
			"displayName": "Reference Sid",
			"name": "ReferenceSid",
			"required": true,
			"description": "The SID of the recording to which the result to read belongs.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording Add On Result"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording Add On Result"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording Add On Result"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording Add On Result"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording Add On Result"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Recordings/{ReferenceSid}/AddOnResults/{AddOnResultSid}/Payloads.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording Add On Result Payload"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Recording AddOnResult Payload resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording Add On Result Payload"
					]
				}
			}
		},
		{
			"displayName": "Reference Sid",
			"name": "ReferenceSid",
			"required": true,
			"description": "The SID of the recording to which the AddOnResult resource that contains the payloads to read belongs.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording Add On Result Payload"
					]
				}
			}
		},
		{
			"displayName": "Add On Result Sid",
			"name": "AddOnResultSid",
			"required": true,
			"description": "The SID of the AddOnResult to which the payloads to read belongs.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording Add On Result Payload"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording Add On Result Payload"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording Add On Result Payload"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording Add On Result Payload"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Recording Add On Result Payload"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/Recordings/{ReferenceSid}/AddOnResults/{AddOnResultSid}/Payloads/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Recording Add On Result Payload"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Recording AddOnResult Payload resources to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Recording Add On Result Payload"
					]
				}
			}
		},
		{
			"displayName": "Reference Sid",
			"name": "ReferenceSid",
			"required": true,
			"description": "The SID of the recording to which the AddOnResult resource that contains the payloads to delete belongs.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Recording Add On Result Payload"
					]
				}
			}
		},
		{
			"displayName": "Add On Result Sid",
			"name": "AddOnResultSid",
			"required": true,
			"description": "The SID of the AddOnResult to which the payloads to delete belongs.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Recording Add On Result Payload"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Recording AddOnResult Payload resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Recording Add On Result Payload"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Recording Add On Result Payload"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Recordings/{ReferenceSid}/AddOnResults/{AddOnResultSid}/Payloads/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Recording Add On Result Payload"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Recording AddOnResult Payload resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Recording Add On Result Payload"
					]
				}
			}
		},
		{
			"displayName": "Reference Sid",
			"name": "ReferenceSid",
			"required": true,
			"description": "The SID of the recording to which the AddOnResult resource that contains the payload to fetch belongs.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Recording Add On Result Payload"
					]
				}
			}
		},
		{
			"displayName": "Add On Result Sid",
			"name": "AddOnResultSid",
			"required": true,
			"description": "The SID of the AddOnResult to which the payload to fetch belongs.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Recording Add On Result Payload"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Recording AddOnResult Payload resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Recording Add On Result Payload"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Recording Add On Result Payload"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/Recordings/{ReferenceSid}/AddOnResults/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Recording Add On Result"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Recording AddOnResult resources to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Recording Add On Result"
					]
				}
			}
		},
		{
			"displayName": "Reference Sid",
			"name": "ReferenceSid",
			"required": true,
			"description": "The SID of the recording to which the result to delete belongs.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Recording Add On Result"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Recording AddOnResult resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Recording Add On Result"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Recording Add On Result"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Recordings/{ReferenceSid}/AddOnResults/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Recording Add On Result"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Recording AddOnResult resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Recording Add On Result"
					]
				}
			}
		},
		{
			"displayName": "Reference Sid",
			"name": "ReferenceSid",
			"required": true,
			"description": "The SID of the recording to which the result to fetch belongs.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Recording Add On Result"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Recording AddOnResult resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Recording Add On Result"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Recording Add On Result"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/Recordings/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Recording"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Recording resources to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Recording"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Recording resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Recording"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Recording"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Recordings/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Recording"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Recording resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Recording"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Recording resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Recording"
					]
				}
			}
		},
		{
			"displayName": "Include Soft Deleted",
			"name": "IncludeSoftDeleted",
			"description": "A boolean parameter indicating whether to retrieve soft deleted recordings or not. Recordings metadata are kept after deletion for a retention period of 40 days.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "IncludeSoftDeleted",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Recording"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Recording"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/SIP/CredentialLists.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Credential List"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the Account that is responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Credential List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Credential List"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Credential List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Credential List"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Credential List"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/CredentialLists.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Credential List"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the Account that is responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Credential List"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/CredentialLists.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Credential List"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Credential List"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/SIP/CredentialLists/{CredentialListSid}/Credentials.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Credential"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the Account that is responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Credential"
					]
				}
			}
		},
		{
			"displayName": "Credential List Sid",
			"name": "CredentialListSid",
			"required": true,
			"description": "The unique id that identifies the credential list that contains the desired credentials.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Credential"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Credential"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Credential"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Credential"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Credential"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/CredentialLists/{CredentialListSid}/Credentials.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Credential"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the Account that is responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Credential"
					]
				}
			}
		},
		{
			"displayName": "Credential List Sid",
			"name": "CredentialListSid",
			"required": true,
			"description": "The unique id that identifies the credential list to include the created credential.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Credential"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/CredentialLists/{CredentialListSid}/Credentials.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Credential"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Credential"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/SIP/CredentialLists/{CredentialListSid}/Credentials/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Credential"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the Account that is responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Credential"
					]
				}
			}
		},
		{
			"displayName": "Credential List Sid",
			"name": "CredentialListSid",
			"required": true,
			"description": "The unique id that identifies the credential list that contains the desired credentials.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Credential"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The unique id that identifies the resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Credential"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Credential"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/SIP/CredentialLists/{CredentialListSid}/Credentials/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Credential"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the Account that is responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Credential"
					]
				}
			}
		},
		{
			"displayName": "Credential List Sid",
			"name": "CredentialListSid",
			"required": true,
			"description": "The unique id that identifies the credential list that contains the desired credential.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Credential"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The unique id that identifies the resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Credential"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Credential"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/CredentialLists/{CredentialListSid}/Credentials/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sip Credential"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the Account that is responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sip Credential"
					]
				}
			}
		},
		{
			"displayName": "Credential List Sid",
			"name": "CredentialListSid",
			"required": true,
			"description": "The unique id that identifies the credential list that includes this credential.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sip Credential"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The unique id that identifies the resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sip Credential"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/CredentialLists/{CredentialListSid}/Credentials/{Sid}.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sip Credential"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sip Credential"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/SIP/CredentialLists/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Credential List"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the Account that is responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Credential List"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The credential list Sid that uniquely identifies this resource",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Credential List"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Credential List"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/SIP/CredentialLists/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Credential List"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the Account that is responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Credential List"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The credential list Sid that uniquely identifies this resource",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Credential List"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Credential List"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/CredentialLists/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sip Credential List"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the Account that is responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sip Credential List"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The credential list Sid that uniquely identifies this resource",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sip Credential List"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/CredentialLists/{Sid}.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sip Credential List"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sip Credential List"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/SIP/Domains.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Domain"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the SipDomain resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Domain"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Domain"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Domain"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Domain"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Domain"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/Domains.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Domain"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that will create the resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Domain"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/Domains.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Domain"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Domain"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Calls/CredentialListMappings.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Auth Calls Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the CredentialListMapping resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Auth Calls Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Domain Sid",
			"name": "DomainSid",
			"required": true,
			"description": "The SID of the SIP domain that contains the resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Auth Calls Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Auth Calls Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Auth Calls Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Auth Calls Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Auth Calls Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Calls/CredentialListMappings.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Auth Calls Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that will create the resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Auth Calls Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Domain Sid",
			"name": "DomainSid",
			"required": true,
			"description": "The SID of the SIP domain that will contain the new resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Auth Calls Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Calls/CredentialListMappings.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Auth Calls Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Auth Calls Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Calls/CredentialListMappings/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Auth Calls Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the CredentialListMapping resources to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Auth Calls Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Domain Sid",
			"name": "DomainSid",
			"required": true,
			"description": "The SID of the SIP domain that contains the resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Auth Calls Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the CredentialListMapping resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Auth Calls Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Auth Calls Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Calls/CredentialListMappings/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Auth Calls Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the CredentialListMapping resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Auth Calls Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Domain Sid",
			"name": "DomainSid",
			"required": true,
			"description": "The SID of the SIP domain that contains the resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Auth Calls Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the CredentialListMapping resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Auth Calls Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Auth Calls Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Calls/IpAccessControlListMappings.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Auth Calls Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the IpAccessControlListMapping resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Auth Calls Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Domain Sid",
			"name": "DomainSid",
			"required": true,
			"description": "The SID of the SIP domain that contains the resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Auth Calls Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Auth Calls Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Auth Calls Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Auth Calls Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Auth Calls Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Calls/IpAccessControlListMappings.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Auth Calls Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that will create the resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Auth Calls Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Domain Sid",
			"name": "DomainSid",
			"required": true,
			"description": "The SID of the SIP domain that will contain the new resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Auth Calls Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Calls/IpAccessControlListMappings.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Auth Calls Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Auth Calls Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Calls/IpAccessControlListMappings/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Auth Calls Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the IpAccessControlListMapping resources to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Auth Calls Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Domain Sid",
			"name": "DomainSid",
			"required": true,
			"description": "The SID of the SIP domain that contains the resources to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Auth Calls Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the IpAccessControlListMapping resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Auth Calls Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Auth Calls Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Calls/IpAccessControlListMappings/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Auth Calls Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the IpAccessControlListMapping resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Auth Calls Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Domain Sid",
			"name": "DomainSid",
			"required": true,
			"description": "The SID of the SIP domain that contains the resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Auth Calls Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the IpAccessControlListMapping resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Auth Calls Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Auth Calls Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Registrations/CredentialListMappings.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Auth Registrations Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the CredentialListMapping resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Auth Registrations Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Domain Sid",
			"name": "DomainSid",
			"required": true,
			"description": "The SID of the SIP domain that contains the resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Auth Registrations Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Auth Registrations Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Auth Registrations Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Auth Registrations Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Auth Registrations Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Registrations/CredentialListMappings.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Auth Registrations Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that will create the resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Auth Registrations Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Domain Sid",
			"name": "DomainSid",
			"required": true,
			"description": "The SID of the SIP domain that will contain the new resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Auth Registrations Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Registrations/CredentialListMappings.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Auth Registrations Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Auth Registrations Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Registrations/CredentialListMappings/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Auth Registrations Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the CredentialListMapping resources to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Auth Registrations Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Domain Sid",
			"name": "DomainSid",
			"required": true,
			"description": "The SID of the SIP domain that contains the resources to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Auth Registrations Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the CredentialListMapping resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Auth Registrations Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Auth Registrations Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Registrations/CredentialListMappings/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Auth Registrations Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the CredentialListMapping resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Auth Registrations Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Domain Sid",
			"name": "DomainSid",
			"required": true,
			"description": "The SID of the SIP domain that contains the resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Auth Registrations Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the CredentialListMapping resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Auth Registrations Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Auth Registrations Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/CredentialListMappings.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the [Account](https://www.twilio.com/docs/iam/api/account) responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Domain Sid",
			"name": "DomainSid",
			"required": true,
			"description": "A 34 character string that uniquely identifies the SIP Domain that includes the resource to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/CredentialListMappings.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the [Account](https://www.twilio.com/docs/iam/api/account) responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Domain Sid",
			"name": "DomainSid",
			"required": true,
			"description": "A 34 character string that uniquely identifies the SIP Domain for which the CredentialList resource will be mapped.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/CredentialListMappings.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/CredentialListMappings/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the [Account](https://www.twilio.com/docs/iam/api/account) responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Domain Sid",
			"name": "DomainSid",
			"required": true,
			"description": "A 34 character string that uniquely identifies the SIP Domain that includes the resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "A 34 character string that uniquely identifies the resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/CredentialListMappings/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the [Account](https://www.twilio.com/docs/iam/api/account) responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Domain Sid",
			"name": "DomainSid",
			"required": true,
			"description": "A 34 character string that uniquely identifies the SIP Domain that includes the resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "A 34 character string that uniquely identifies the resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Credential List Mapping"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/IpAccessControlListMappings.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the Account that is responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Domain Sid",
			"name": "DomainSid",
			"required": true,
			"description": "A 34 character string that uniquely identifies the SIP domain.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/IpAccessControlListMappings.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the Account that is responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Domain Sid",
			"name": "DomainSid",
			"required": true,
			"description": "A 34 character string that uniquely identifies the SIP domain.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/IpAccessControlListMappings.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/IpAccessControlListMappings/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the Account that is responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Domain Sid",
			"name": "DomainSid",
			"required": true,
			"description": "A 34 character string that uniquely identifies the SIP domain.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "A 34 character string that uniquely identifies the resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/IpAccessControlListMappings/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the Account that is responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Domain Sid",
			"name": "DomainSid",
			"required": true,
			"description": "A 34 character string that uniquely identifies the SIP domain.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "A 34 character string that uniquely identifies the resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Ip Access Control List Mapping"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Domain"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the SipDomain resources to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Domain"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the SipDomain resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Domain"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Domain"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Domain"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the SipDomain resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Domain"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the SipDomain resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Domain"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Domain"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sip Domain"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the SipDomain resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sip Domain"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the SipDomain resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sip Domain"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{Sid}.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sip Domain"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sip Domain"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/SIP/IpAccessControlLists.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Ip Access Control List"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the [Account](https://www.twilio.com/docs/iam/api/account) responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Ip Access Control List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Ip Access Control List"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Ip Access Control List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Ip Access Control List"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Ip Access Control List"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/IpAccessControlLists.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Ip Access Control List"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the [Account](https://www.twilio.com/docs/iam/api/account) responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Ip Access Control List"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/IpAccessControlLists.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Ip Access Control List"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Ip Access Control List"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/SIP/IpAccessControlLists/{IpAccessControlListSid}/IpAddresses.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Ip Address"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the [Account](https://www.twilio.com/docs/iam/api/account) responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Ip Address"
					]
				}
			}
		},
		{
			"displayName": "Ip Access Control List Sid",
			"name": "IpAccessControlListSid",
			"required": true,
			"description": "The IpAccessControlList Sid that identifies the IpAddress resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Ip Address"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Ip Address"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Ip Address"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Ip Address"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sip Ip Address"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/IpAccessControlLists/{IpAccessControlListSid}/IpAddresses.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Ip Address"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the [Account](https://www.twilio.com/docs/iam/api/account) responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Ip Address"
					]
				}
			}
		},
		{
			"displayName": "Ip Access Control List Sid",
			"name": "IpAccessControlListSid",
			"required": true,
			"description": "The IpAccessControlList Sid with which to associate the created IpAddress resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Ip Address"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/IpAccessControlLists/{IpAccessControlListSid}/IpAddresses.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Ip Address"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sip Ip Address"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/SIP/IpAccessControlLists/{IpAccessControlListSid}/IpAddresses/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Ip Address"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the [Account](https://www.twilio.com/docs/iam/api/account) responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Ip Address"
					]
				}
			}
		},
		{
			"displayName": "Ip Access Control List Sid",
			"name": "IpAccessControlListSid",
			"required": true,
			"description": "The IpAccessControlList Sid that identifies the IpAddress resources to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Ip Address"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "A 34 character string that uniquely identifies the resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Ip Address"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Ip Address"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/SIP/IpAccessControlLists/{IpAccessControlListSid}/IpAddresses/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Ip Address"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the [Account](https://www.twilio.com/docs/iam/api/account) responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Ip Address"
					]
				}
			}
		},
		{
			"displayName": "Ip Access Control List Sid",
			"name": "IpAccessControlListSid",
			"required": true,
			"description": "The IpAccessControlList Sid that identifies the IpAddress resources to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Ip Address"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "A 34 character string that uniquely identifies the IpAddress resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Ip Address"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Ip Address"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/IpAccessControlLists/{IpAccessControlListSid}/IpAddresses/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sip Ip Address"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the [Account](https://www.twilio.com/docs/iam/api/account) responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sip Ip Address"
					]
				}
			}
		},
		{
			"displayName": "Ip Access Control List Sid",
			"name": "IpAccessControlListSid",
			"required": true,
			"description": "The IpAccessControlList Sid that identifies the IpAddress resources to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sip Ip Address"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "A 34 character string that identifies the IpAddress resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sip Ip Address"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/IpAccessControlLists/{IpAccessControlListSid}/IpAddresses/{Sid}.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sip Ip Address"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sip Ip Address"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/SIP/IpAccessControlLists/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Ip Access Control List"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the [Account](https://www.twilio.com/docs/iam/api/account) responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Ip Access Control List"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "A 34 character string that uniquely identifies the resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Ip Access Control List"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sip Ip Access Control List"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/SIP/IpAccessControlLists/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Ip Access Control List"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the [Account](https://www.twilio.com/docs/iam/api/account) responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Ip Access Control List"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "A 34 character string that uniquely identifies the resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Ip Access Control List"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sip Ip Access Control List"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/IpAccessControlLists/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sip Ip Access Control List"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The unique id of the [Account](https://www.twilio.com/docs/iam/api/account) responsible for this resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sip Ip Access Control List"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "A 34 character string that uniquely identifies the resource to udpate.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sip Ip Access Control List"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SIP/IpAccessControlLists/{Sid}.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sip Ip Access Control List"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sip Ip Access Control List"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/SMS/ShortCodes.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Short Code"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the ShortCode resource(s) to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Short Code"
					]
				}
			}
		},
		{
			"displayName": "Friendly Name",
			"name": "FriendlyName",
			"description": "The string that identifies the ShortCode resources to read.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "FriendlyName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Short Code"
					]
				}
			}
		},
		{
			"displayName": "Short Code",
			"name": "ShortCode",
			"description": "Only show the ShortCode resources that match this pattern. You can specify partial numbers and use '*' as a wildcard for any digit.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ShortCode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Short Code"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Short Code"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Short Code"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Short Code"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Short Code"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/SMS/ShortCodes/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Short Code"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the ShortCode resource(s) to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Short Code"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the ShortCode resource to fetch",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Short Code"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Short Code"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SMS/ShortCodes/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Short Code"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the ShortCode resource(s) to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Short Code"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the ShortCode resource to update",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Short Code"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SMS/ShortCodes/{Sid}.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Short Code"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Short Code"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/SigningKeys.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Signing Key"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Signing Key"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Signing Key"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Signing Key"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Signing Key"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Signing Key"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SigningKeys.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create New Signing Key"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that will be responsible for the new Key resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create New Signing Key"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SigningKeys.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create New Signing Key"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create New Signing Key"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/SigningKeys/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Signing Key"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Signing Key"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Signing Key"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Signing Key"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/SigningKeys/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Signing Key"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Signing Key"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Signing Key"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Signing Key"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SigningKeys/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Signing Key"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Signing Key"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Signing Key"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/SigningKeys/{Sid}.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Signing Key"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Signing Key"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Tokens.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Token"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that will create the resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Token"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Tokens.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Token"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Token"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Transcriptions.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Transcription"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Transcription resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Transcription"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Transcription"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Transcription"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Transcription"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Transcription"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/Transcriptions/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Transcription"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Transcription resources to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Transcription"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Transcription resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Transcription"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Transcription"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Transcriptions/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Transcription"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Transcription resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Transcription"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the Transcription resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Transcription"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Transcription"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Usage/Records.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the UsageRecord resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "Category",
			"description": "The [usage category](https://www.twilio.com/docs/usage/api/usage-record#usage-categories) of the UsageRecord resources to read. Only UsageRecord resources in the specified category are retrieved.",
			"default": "a2p-registration-fees",
			"type": "options",
			"options": [
				{
					"name": "A 2 P Registration Fees",
					"value": "a2p-registration-fees"
				},
				{
					"name": "Agent Conference",
					"value": "agent-conference"
				},
				{
					"name": "Amazon Polly",
					"value": "amazon-polly"
				},
				{
					"name": "Answering Machine Detection",
					"value": "answering-machine-detection"
				},
				{
					"name": "Authy Authentications",
					"value": "authy-authentications"
				},
				{
					"name": "Authy Calls Outbound",
					"value": "authy-calls-outbound"
				},
				{
					"name": "Authy Monthly Fees",
					"value": "authy-monthly-fees"
				},
				{
					"name": "Authy Phone Intelligence",
					"value": "authy-phone-intelligence"
				},
				{
					"name": "Authy Phone Verifications",
					"value": "authy-phone-verifications"
				},
				{
					"name": "Authy Sms Outbound",
					"value": "authy-sms-outbound"
				},
				{
					"name": "Call Progess Events",
					"value": "call-progess-events"
				},
				{
					"name": "Calleridlookups",
					"value": "calleridlookups"
				},
				{
					"name": "Calls",
					"value": "calls"
				},
				{
					"name": "Calls Client",
					"value": "calls-client"
				},
				{
					"name": "Calls Globalconference",
					"value": "calls-globalconference"
				},
				{
					"name": "Calls Inbound",
					"value": "calls-inbound"
				},
				{
					"name": "Calls Inbound Local",
					"value": "calls-inbound-local"
				},
				{
					"name": "Calls Inbound Mobile",
					"value": "calls-inbound-mobile"
				},
				{
					"name": "Calls Inbound Tollfree",
					"value": "calls-inbound-tollfree"
				},
				{
					"name": "Calls Outbound",
					"value": "calls-outbound"
				},
				{
					"name": "Calls Pay Verb Transactions",
					"value": "calls-pay-verb-transactions"
				},
				{
					"name": "Calls Recordings",
					"value": "calls-recordings"
				},
				{
					"name": "Calls Sip",
					"value": "calls-sip"
				},
				{
					"name": "Calls Sip Inbound",
					"value": "calls-sip-inbound"
				},
				{
					"name": "Calls Sip Outbound",
					"value": "calls-sip-outbound"
				},
				{
					"name": "Calls Transfers",
					"value": "calls-transfers"
				},
				{
					"name": "Carrier Lookups",
					"value": "carrier-lookups"
				},
				{
					"name": "Conversations",
					"value": "conversations"
				},
				{
					"name": "Conversations Api Requests",
					"value": "conversations-api-requests"
				},
				{
					"name": "Conversations Conversation Events",
					"value": "conversations-conversation-events"
				},
				{
					"name": "Conversations Endpoint Connectivity",
					"value": "conversations-endpoint-connectivity"
				},
				{
					"name": "Conversations Events",
					"value": "conversations-events"
				},
				{
					"name": "Conversations Participant Events",
					"value": "conversations-participant-events"
				},
				{
					"name": "Conversations Participants",
					"value": "conversations-participants"
				},
				{
					"name": "Cps",
					"value": "cps"
				},
				{
					"name": "Flex Usage",
					"value": "flex-usage"
				},
				{
					"name": "Fraud Lookups",
					"value": "fraud-lookups"
				},
				{
					"name": "Group Rooms",
					"value": "group-rooms"
				},
				{
					"name": "Group Rooms Data Track",
					"value": "group-rooms-data-track"
				},
				{
					"name": "Group Rooms Encrypted Media Recorded",
					"value": "group-rooms-encrypted-media-recorded"
				},
				{
					"name": "Group Rooms Media Downloaded",
					"value": "group-rooms-media-downloaded"
				},
				{
					"name": "Group Rooms Media Recorded",
					"value": "group-rooms-media-recorded"
				},
				{
					"name": "Group Rooms Media Routed",
					"value": "group-rooms-media-routed"
				},
				{
					"name": "Group Rooms Media Stored",
					"value": "group-rooms-media-stored"
				},
				{
					"name": "Group Rooms Participant Minutes",
					"value": "group-rooms-participant-minutes"
				},
				{
					"name": "Group Rooms Recorded Minutes",
					"value": "group-rooms-recorded-minutes"
				},
				{
					"name": "Imp V 1 Usage",
					"value": "imp-v1-usage"
				},
				{
					"name": "Lookups",
					"value": "lookups"
				},
				{
					"name": "Marketplace",
					"value": "marketplace"
				},
				{
					"name": "Marketplace Algorithmia Named Entity Recognition",
					"value": "marketplace-algorithmia-named-entity-recognition"
				},
				{
					"name": "Marketplace Cadence Transcription",
					"value": "marketplace-cadence-transcription"
				},
				{
					"name": "Marketplace Cadence Translation",
					"value": "marketplace-cadence-translation"
				},
				{
					"name": "Marketplace Capio Speech To Text",
					"value": "marketplace-capio-speech-to-text"
				},
				{
					"name": "Marketplace Convriza Ababa",
					"value": "marketplace-convriza-ababa"
				},
				{
					"name": "Marketplace Deepgram Phrase Detector",
					"value": "marketplace-deepgram-phrase-detector"
				},
				{
					"name": "Marketplace Digital Segment Business Info",
					"value": "marketplace-digital-segment-business-info"
				},
				{
					"name": "Marketplace Facebook Offline Conversions",
					"value": "marketplace-facebook-offline-conversions"
				},
				{
					"name": "Marketplace Google Speech To Text",
					"value": "marketplace-google-speech-to-text"
				},
				{
					"name": "Marketplace Ibm Watson Message Insights",
					"value": "marketplace-ibm-watson-message-insights"
				},
				{
					"name": "Marketplace Ibm Watson Message Sentiment",
					"value": "marketplace-ibm-watson-message-sentiment"
				},
				{
					"name": "Marketplace Ibm Watson Recording Analysis",
					"value": "marketplace-ibm-watson-recording-analysis"
				},
				{
					"name": "Marketplace Ibm Watson Tone Analyzer",
					"value": "marketplace-ibm-watson-tone-analyzer"
				},
				{
					"name": "Marketplace Icehook Systems Scout",
					"value": "marketplace-icehook-systems-scout"
				},
				{
					"name": "Marketplace Infogroup Dataaxle Bizinfo",
					"value": "marketplace-infogroup-dataaxle-bizinfo"
				},
				{
					"name": "Marketplace Keen Io Contact Center Analytics",
					"value": "marketplace-keen-io-contact-center-analytics"
				},
				{
					"name": "Marketplace Marchex Cleancall",
					"value": "marketplace-marchex-cleancall"
				},
				{
					"name": "Marketplace Marchex Sentiment Analysis For Sms",
					"value": "marketplace-marchex-sentiment-analysis-for-sms"
				},
				{
					"name": "Marketplace Marketplace Nextcaller Social Id",
					"value": "marketplace-marketplace-nextcaller-social-id"
				},
				{
					"name": "Marketplace Mobile Commons Opt Out Classifier",
					"value": "marketplace-mobile-commons-opt-out-classifier"
				},
				{
					"name": "Marketplace Nexiwave Voicemail To Text",
					"value": "marketplace-nexiwave-voicemail-to-text"
				},
				{
					"name": "Marketplace Nextcaller Advanced Caller Identification",
					"value": "marketplace-nextcaller-advanced-caller-identification"
				},
				{
					"name": "Marketplace Nomorobo Spam Score",
					"value": "marketplace-nomorobo-spam-score"
				},
				{
					"name": "Marketplace Payfone Tcpa Compliance",
					"value": "marketplace-payfone-tcpa-compliance"
				},
				{
					"name": "Marketplace Remeeting Automatic Speech Recognition",
					"value": "marketplace-remeeting-automatic-speech-recognition"
				},
				{
					"name": "Marketplace Tcpa Defense Solutions Blacklist Feed",
					"value": "marketplace-tcpa-defense-solutions-blacklist-feed"
				},
				{
					"name": "Marketplace Telo Opencnam",
					"value": "marketplace-telo-opencnam"
				},
				{
					"name": "Marketplace Truecnam True Spam",
					"value": "marketplace-truecnam-true-spam"
				},
				{
					"name": "Marketplace Twilio Caller Name Lookup Us",
					"value": "marketplace-twilio-caller-name-lookup-us"
				},
				{
					"name": "Marketplace Twilio Carrier Information Lookup",
					"value": "marketplace-twilio-carrier-information-lookup"
				},
				{
					"name": "Marketplace Voicebase Pci",
					"value": "marketplace-voicebase-pci"
				},
				{
					"name": "Marketplace Voicebase Transcription",
					"value": "marketplace-voicebase-transcription"
				},
				{
					"name": "Marketplace Voicebase Transcription Custom Vocabulary",
					"value": "marketplace-voicebase-transcription-custom-vocabulary"
				},
				{
					"name": "Marketplace Whitepages Pro Caller Identification",
					"value": "marketplace-whitepages-pro-caller-identification"
				},
				{
					"name": "Marketplace Whitepages Pro Phone Intelligence",
					"value": "marketplace-whitepages-pro-phone-intelligence"
				},
				{
					"name": "Marketplace Whitepages Pro Phone Reputation",
					"value": "marketplace-whitepages-pro-phone-reputation"
				},
				{
					"name": "Marketplace Wolfarm Spoken Results",
					"value": "marketplace-wolfarm-spoken-results"
				},
				{
					"name": "Marketplace Wolfram Short Answer",
					"value": "marketplace-wolfram-short-answer"
				},
				{
					"name": "Marketplace Ytica Contact Center Reporting Analytics",
					"value": "marketplace-ytica-contact-center-reporting-analytics"
				},
				{
					"name": "Mediastorage",
					"value": "mediastorage"
				},
				{
					"name": "Mms",
					"value": "mms"
				},
				{
					"name": "Mms Inbound",
					"value": "mms-inbound"
				},
				{
					"name": "Mms Inbound Longcode",
					"value": "mms-inbound-longcode"
				},
				{
					"name": "Mms Inbound Shortcode",
					"value": "mms-inbound-shortcode"
				},
				{
					"name": "Mms Messages Carrierfees",
					"value": "mms-messages-carrierfees"
				},
				{
					"name": "Mms Outbound",
					"value": "mms-outbound"
				},
				{
					"name": "Mms Outbound Longcode",
					"value": "mms-outbound-longcode"
				},
				{
					"name": "Mms Outbound Shortcode",
					"value": "mms-outbound-shortcode"
				},
				{
					"name": "Monitor Reads",
					"value": "monitor-reads"
				},
				{
					"name": "Monitor Storage",
					"value": "monitor-storage"
				},
				{
					"name": "Monitor Writes",
					"value": "monitor-writes"
				},
				{
					"name": "Notify",
					"value": "notify"
				},
				{
					"name": "Notify Actions Attempts",
					"value": "notify-actions-attempts"
				},
				{
					"name": "Notify Channels",
					"value": "notify-channels"
				},
				{
					"name": "Number Format Lookups",
					"value": "number-format-lookups"
				},
				{
					"name": "Pchat",
					"value": "pchat"
				},
				{
					"name": "Pchat Users",
					"value": "pchat-users"
				},
				{
					"name": "Peer To Peer Rooms Participant Minutes",
					"value": "peer-to-peer-rooms-participant-minutes"
				},
				{
					"name": "Pfax",
					"value": "pfax"
				},
				{
					"name": "Pfax Minutes",
					"value": "pfax-minutes"
				},
				{
					"name": "Pfax Minutes Inbound",
					"value": "pfax-minutes-inbound"
				},
				{
					"name": "Pfax Minutes Outbound",
					"value": "pfax-minutes-outbound"
				},
				{
					"name": "Pfax Pages",
					"value": "pfax-pages"
				},
				{
					"name": "Phonenumbers",
					"value": "phonenumbers"
				},
				{
					"name": "Phonenumbers Cps",
					"value": "phonenumbers-cps"
				},
				{
					"name": "Phonenumbers Emergency",
					"value": "phonenumbers-emergency"
				},
				{
					"name": "Phonenumbers Local",
					"value": "phonenumbers-local"
				},
				{
					"name": "Phonenumbers Mobile",
					"value": "phonenumbers-mobile"
				},
				{
					"name": "Phonenumbers Setups",
					"value": "phonenumbers-setups"
				},
				{
					"name": "Phonenumbers Tollfree",
					"value": "phonenumbers-tollfree"
				},
				{
					"name": "Premiumsupport",
					"value": "premiumsupport"
				},
				{
					"name": "Proxy",
					"value": "proxy"
				},
				{
					"name": "Proxy Active Sessions",
					"value": "proxy-active-sessions"
				},
				{
					"name": "Pstnconnectivity",
					"value": "pstnconnectivity"
				},
				{
					"name": "Pv",
					"value": "pv"
				},
				{
					"name": "Pv Composition Media Downloaded",
					"value": "pv-composition-media-downloaded"
				},
				{
					"name": "Pv Composition Media Encrypted",
					"value": "pv-composition-media-encrypted"
				},
				{
					"name": "Pv Composition Media Stored",
					"value": "pv-composition-media-stored"
				},
				{
					"name": "Pv Composition Minutes",
					"value": "pv-composition-minutes"
				},
				{
					"name": "Pv Recording Compositions",
					"value": "pv-recording-compositions"
				},
				{
					"name": "Pv Room Participants",
					"value": "pv-room-participants"
				},
				{
					"name": "Pv Room Participants Au 1",
					"value": "pv-room-participants-au1"
				},
				{
					"name": "Pv Room Participants Br 1",
					"value": "pv-room-participants-br1"
				},
				{
					"name": "Pv Room Participants Ie 1",
					"value": "pv-room-participants-ie1"
				},
				{
					"name": "Pv Room Participants Jp 1",
					"value": "pv-room-participants-jp1"
				},
				{
					"name": "Pv Room Participants Sg 1",
					"value": "pv-room-participants-sg1"
				},
				{
					"name": "Pv Room Participants Us 1",
					"value": "pv-room-participants-us1"
				},
				{
					"name": "Pv Room Participants Us 2",
					"value": "pv-room-participants-us2"
				},
				{
					"name": "Pv Rooms",
					"value": "pv-rooms"
				},
				{
					"name": "Pv Sip Endpoint Registrations",
					"value": "pv-sip-endpoint-registrations"
				},
				{
					"name": "Recordings",
					"value": "recordings"
				},
				{
					"name": "Recordingstorage",
					"value": "recordingstorage"
				},
				{
					"name": "Rooms Group Bandwidth",
					"value": "rooms-group-bandwidth"
				},
				{
					"name": "Rooms Group Minutes",
					"value": "rooms-group-minutes"
				},
				{
					"name": "Rooms Peer To Peer Minutes",
					"value": "rooms-peer-to-peer-minutes"
				},
				{
					"name": "Shortcodes",
					"value": "shortcodes"
				},
				{
					"name": "Shortcodes Customerowned",
					"value": "shortcodes-customerowned"
				},
				{
					"name": "Shortcodes Mms Enablement",
					"value": "shortcodes-mms-enablement"
				},
				{
					"name": "Shortcodes Mps",
					"value": "shortcodes-mps"
				},
				{
					"name": "Shortcodes Random",
					"value": "shortcodes-random"
				},
				{
					"name": "Shortcodes Uk",
					"value": "shortcodes-uk"
				},
				{
					"name": "Shortcodes Vanity",
					"value": "shortcodes-vanity"
				},
				{
					"name": "Small Group Rooms",
					"value": "small-group-rooms"
				},
				{
					"name": "Small Group Rooms Data Track",
					"value": "small-group-rooms-data-track"
				},
				{
					"name": "Small Group Rooms Participant Minutes",
					"value": "small-group-rooms-participant-minutes"
				},
				{
					"name": "Sms",
					"value": "sms"
				},
				{
					"name": "Sms Inbound",
					"value": "sms-inbound"
				},
				{
					"name": "Sms Inbound Longcode",
					"value": "sms-inbound-longcode"
				},
				{
					"name": "Sms Inbound Shortcode",
					"value": "sms-inbound-shortcode"
				},
				{
					"name": "Sms Messages Carrierfees",
					"value": "sms-messages-carrierfees"
				},
				{
					"name": "Sms Messages Features",
					"value": "sms-messages-features"
				},
				{
					"name": "Sms Messages Features Senderid",
					"value": "sms-messages-features-senderid"
				},
				{
					"name": "Sms Outbound",
					"value": "sms-outbound"
				},
				{
					"name": "Sms Outbound Content Inspection",
					"value": "sms-outbound-content-inspection"
				},
				{
					"name": "Sms Outbound Longcode",
					"value": "sms-outbound-longcode"
				},
				{
					"name": "Sms Outbound Shortcode",
					"value": "sms-outbound-shortcode"
				},
				{
					"name": "Speech Recognition",
					"value": "speech-recognition"
				},
				{
					"name": "Studio Engagements",
					"value": "studio-engagements"
				},
				{
					"name": "Sync",
					"value": "sync"
				},
				{
					"name": "Sync Actions",
					"value": "sync-actions"
				},
				{
					"name": "Sync Endpoint Hours",
					"value": "sync-endpoint-hours"
				},
				{
					"name": "Sync Endpoint Hours Above Daily Cap",
					"value": "sync-endpoint-hours-above-daily-cap"
				},
				{
					"name": "Taskrouter Tasks",
					"value": "taskrouter-tasks"
				},
				{
					"name": "Totalprice",
					"value": "totalprice"
				},
				{
					"name": "Transcriptions",
					"value": "transcriptions"
				},
				{
					"name": "Trunking Cps",
					"value": "trunking-cps"
				},
				{
					"name": "Trunking Emergency Calls",
					"value": "trunking-emergency-calls"
				},
				{
					"name": "Trunking Origination",
					"value": "trunking-origination"
				},
				{
					"name": "Trunking Origination Local",
					"value": "trunking-origination-local"
				},
				{
					"name": "Trunking Origination Mobile",
					"value": "trunking-origination-mobile"
				},
				{
					"name": "Trunking Origination Tollfree",
					"value": "trunking-origination-tollfree"
				},
				{
					"name": "Trunking Recordings",
					"value": "trunking-recordings"
				},
				{
					"name": "Trunking Secure",
					"value": "trunking-secure"
				},
				{
					"name": "Trunking Termination",
					"value": "trunking-termination"
				},
				{
					"name": "Turnmegabytes",
					"value": "turnmegabytes"
				},
				{
					"name": "Turnmegabytes Australia",
					"value": "turnmegabytes-australia"
				},
				{
					"name": "Turnmegabytes Brasil",
					"value": "turnmegabytes-brasil"
				},
				{
					"name": "Turnmegabytes Germany",
					"value": "turnmegabytes-germany"
				},
				{
					"name": "Turnmegabytes India",
					"value": "turnmegabytes-india"
				},
				{
					"name": "Turnmegabytes Ireland",
					"value": "turnmegabytes-ireland"
				},
				{
					"name": "Turnmegabytes Japan",
					"value": "turnmegabytes-japan"
				},
				{
					"name": "Turnmegabytes Singapore",
					"value": "turnmegabytes-singapore"
				},
				{
					"name": "Turnmegabytes Useast",
					"value": "turnmegabytes-useast"
				},
				{
					"name": "Turnmegabytes Uswest",
					"value": "turnmegabytes-uswest"
				},
				{
					"name": "Twilio Interconnect",
					"value": "twilio-interconnect"
				},
				{
					"name": "Verify Push",
					"value": "verify-push"
				},
				{
					"name": "Verify Totp",
					"value": "verify-totp"
				},
				{
					"name": "Verify Whatsapp Conversations Business Initiated",
					"value": "verify-whatsapp-conversations-business-initiated"
				},
				{
					"name": "Video Recordings",
					"value": "video-recordings"
				},
				{
					"name": "Virtual Agent",
					"value": "virtual-agent"
				},
				{
					"name": "Voice Insights",
					"value": "voice-insights"
				},
				{
					"name": "Voice Insights Client Insights On Demand Minute",
					"value": "voice-insights-client-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Ptsn Insights On Demand Minute",
					"value": "voice-insights-ptsn-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Sip Interface Insights On Demand Minute",
					"value": "voice-insights-sip-interface-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Sip Trunking Insights On Demand Minute",
					"value": "voice-insights-sip-trunking-insights-on-demand-minute"
				},
				{
					"name": "Wireless",
					"value": "wireless"
				},
				{
					"name": "Wireless Orders",
					"value": "wireless-orders"
				},
				{
					"name": "Wireless Orders Artwork",
					"value": "wireless-orders-artwork"
				},
				{
					"name": "Wireless Orders Bulk",
					"value": "wireless-orders-bulk"
				},
				{
					"name": "Wireless Orders Esim",
					"value": "wireless-orders-esim"
				},
				{
					"name": "Wireless Orders Starter",
					"value": "wireless-orders-starter"
				},
				{
					"name": "Wireless Usage",
					"value": "wireless-usage"
				},
				{
					"name": "Wireless Usage Commands",
					"value": "wireless-usage-commands"
				},
				{
					"name": "Wireless Usage Commands Africa",
					"value": "wireless-usage-commands-africa"
				},
				{
					"name": "Wireless Usage Commands Asia",
					"value": "wireless-usage-commands-asia"
				},
				{
					"name": "Wireless Usage Commands Centralandsouthamerica",
					"value": "wireless-usage-commands-centralandsouthamerica"
				},
				{
					"name": "Wireless Usage Commands Europe",
					"value": "wireless-usage-commands-europe"
				},
				{
					"name": "Wireless Usage Commands Home",
					"value": "wireless-usage-commands-home"
				},
				{
					"name": "Wireless Usage Commands Northamerica",
					"value": "wireless-usage-commands-northamerica"
				},
				{
					"name": "Wireless Usage Commands Oceania",
					"value": "wireless-usage-commands-oceania"
				},
				{
					"name": "Wireless Usage Commands Roaming",
					"value": "wireless-usage-commands-roaming"
				},
				{
					"name": "Wireless Usage Data",
					"value": "wireless-usage-data"
				},
				{
					"name": "Wireless Usage Data Africa",
					"value": "wireless-usage-data-africa"
				},
				{
					"name": "Wireless Usage Data Asia",
					"value": "wireless-usage-data-asia"
				},
				{
					"name": "Wireless Usage Data Centralandsouthamerica",
					"value": "wireless-usage-data-centralandsouthamerica"
				},
				{
					"name": "Wireless Usage Data Custom Additionalmb",
					"value": "wireless-usage-data-custom-additionalmb"
				},
				{
					"name": "Wireless Usage Data Custom First 5 Mb",
					"value": "wireless-usage-data-custom-first5mb"
				},
				{
					"name": "Wireless Usage Data Domestic Roaming",
					"value": "wireless-usage-data-domestic-roaming"
				},
				{
					"name": "Wireless Usage Data Europe",
					"value": "wireless-usage-data-europe"
				},
				{
					"name": "Wireless Usage Data Individual Additionalgb",
					"value": "wireless-usage-data-individual-additionalgb"
				},
				{
					"name": "Wireless Usage Data Individual Firstgb",
					"value": "wireless-usage-data-individual-firstgb"
				},
				{
					"name": "Wireless Usage Data International Roaming Canada",
					"value": "wireless-usage-data-international-roaming-canada"
				},
				{
					"name": "Wireless Usage Data International Roaming India",
					"value": "wireless-usage-data-international-roaming-india"
				},
				{
					"name": "Wireless Usage Data International Roaming Mexico",
					"value": "wireless-usage-data-international-roaming-mexico"
				},
				{
					"name": "Wireless Usage Data Northamerica",
					"value": "wireless-usage-data-northamerica"
				},
				{
					"name": "Wireless Usage Data Oceania",
					"value": "wireless-usage-data-oceania"
				},
				{
					"name": "Wireless Usage Data Pooled",
					"value": "wireless-usage-data-pooled"
				},
				{
					"name": "Wireless Usage Data Pooled Downlink",
					"value": "wireless-usage-data-pooled-downlink"
				},
				{
					"name": "Wireless Usage Data Pooled Uplink",
					"value": "wireless-usage-data-pooled-uplink"
				},
				{
					"name": "Wireless Usage Mrc",
					"value": "wireless-usage-mrc"
				},
				{
					"name": "Wireless Usage Mrc Custom",
					"value": "wireless-usage-mrc-custom"
				},
				{
					"name": "Wireless Usage Mrc Individual",
					"value": "wireless-usage-mrc-individual"
				},
				{
					"name": "Wireless Usage Mrc Pooled",
					"value": "wireless-usage-mrc-pooled"
				},
				{
					"name": "Wireless Usage Mrc Suspended",
					"value": "wireless-usage-mrc-suspended"
				},
				{
					"name": "Wireless Usage Sms",
					"value": "wireless-usage-sms"
				},
				{
					"name": "Wireless Usage Voice",
					"value": "wireless-usage-voice"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Category",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record"
					]
				}
			}
		},
		{
			"displayName": "Start Date",
			"name": "StartDate",
			"description": "Only include usage that has occurred on or after this date. Specify the date in GMT and format as `YYYY-MM-DD`. You can also specify offsets from the current date, such as: `-30days`, which will set the start date to be 30 days before the current date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StartDate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record"
					]
				}
			}
		},
		{
			"displayName": "End Date",
			"name": "EndDate",
			"description": "Only include usage that occurred on or before this date. Specify the date in GMT and format as `YYYY-MM-DD`.  You can also specify offsets from the current date, such as: `+30days`, which will set the end date to 30 days from the current date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EndDate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record"
					]
				}
			}
		},
		{
			"displayName": "Include Subaccounts",
			"name": "IncludeSubaccounts",
			"description": "Whether to include usage from the master account and all its subaccounts. Can be: `true` (the default) to include usage from the master account and all subaccounts or `false` to retrieve usage from only the specified account.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "IncludeSubaccounts",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Usage/Records/AllTime.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record All Time"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the UsageRecord resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record All Time"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "Category",
			"description": "The [usage category](https://www.twilio.com/docs/usage/api/usage-record#usage-categories) of the UsageRecord resources to read. Only UsageRecord resources in the specified category are retrieved.",
			"default": "a2p-registration-fees",
			"type": "options",
			"options": [
				{
					"name": "A 2 P Registration Fees",
					"value": "a2p-registration-fees"
				},
				{
					"name": "Agent Conference",
					"value": "agent-conference"
				},
				{
					"name": "Amazon Polly",
					"value": "amazon-polly"
				},
				{
					"name": "Answering Machine Detection",
					"value": "answering-machine-detection"
				},
				{
					"name": "Authy Authentications",
					"value": "authy-authentications"
				},
				{
					"name": "Authy Calls Outbound",
					"value": "authy-calls-outbound"
				},
				{
					"name": "Authy Monthly Fees",
					"value": "authy-monthly-fees"
				},
				{
					"name": "Authy Phone Intelligence",
					"value": "authy-phone-intelligence"
				},
				{
					"name": "Authy Phone Verifications",
					"value": "authy-phone-verifications"
				},
				{
					"name": "Authy Sms Outbound",
					"value": "authy-sms-outbound"
				},
				{
					"name": "Call Progess Events",
					"value": "call-progess-events"
				},
				{
					"name": "Calleridlookups",
					"value": "calleridlookups"
				},
				{
					"name": "Calls",
					"value": "calls"
				},
				{
					"name": "Calls Client",
					"value": "calls-client"
				},
				{
					"name": "Calls Globalconference",
					"value": "calls-globalconference"
				},
				{
					"name": "Calls Inbound",
					"value": "calls-inbound"
				},
				{
					"name": "Calls Inbound Local",
					"value": "calls-inbound-local"
				},
				{
					"name": "Calls Inbound Mobile",
					"value": "calls-inbound-mobile"
				},
				{
					"name": "Calls Inbound Tollfree",
					"value": "calls-inbound-tollfree"
				},
				{
					"name": "Calls Outbound",
					"value": "calls-outbound"
				},
				{
					"name": "Calls Pay Verb Transactions",
					"value": "calls-pay-verb-transactions"
				},
				{
					"name": "Calls Recordings",
					"value": "calls-recordings"
				},
				{
					"name": "Calls Sip",
					"value": "calls-sip"
				},
				{
					"name": "Calls Sip Inbound",
					"value": "calls-sip-inbound"
				},
				{
					"name": "Calls Sip Outbound",
					"value": "calls-sip-outbound"
				},
				{
					"name": "Calls Transfers",
					"value": "calls-transfers"
				},
				{
					"name": "Carrier Lookups",
					"value": "carrier-lookups"
				},
				{
					"name": "Conversations",
					"value": "conversations"
				},
				{
					"name": "Conversations Api Requests",
					"value": "conversations-api-requests"
				},
				{
					"name": "Conversations Conversation Events",
					"value": "conversations-conversation-events"
				},
				{
					"name": "Conversations Endpoint Connectivity",
					"value": "conversations-endpoint-connectivity"
				},
				{
					"name": "Conversations Events",
					"value": "conversations-events"
				},
				{
					"name": "Conversations Participant Events",
					"value": "conversations-participant-events"
				},
				{
					"name": "Conversations Participants",
					"value": "conversations-participants"
				},
				{
					"name": "Cps",
					"value": "cps"
				},
				{
					"name": "Flex Usage",
					"value": "flex-usage"
				},
				{
					"name": "Fraud Lookups",
					"value": "fraud-lookups"
				},
				{
					"name": "Group Rooms",
					"value": "group-rooms"
				},
				{
					"name": "Group Rooms Data Track",
					"value": "group-rooms-data-track"
				},
				{
					"name": "Group Rooms Encrypted Media Recorded",
					"value": "group-rooms-encrypted-media-recorded"
				},
				{
					"name": "Group Rooms Media Downloaded",
					"value": "group-rooms-media-downloaded"
				},
				{
					"name": "Group Rooms Media Recorded",
					"value": "group-rooms-media-recorded"
				},
				{
					"name": "Group Rooms Media Routed",
					"value": "group-rooms-media-routed"
				},
				{
					"name": "Group Rooms Media Stored",
					"value": "group-rooms-media-stored"
				},
				{
					"name": "Group Rooms Participant Minutes",
					"value": "group-rooms-participant-minutes"
				},
				{
					"name": "Group Rooms Recorded Minutes",
					"value": "group-rooms-recorded-minutes"
				},
				{
					"name": "Imp V 1 Usage",
					"value": "imp-v1-usage"
				},
				{
					"name": "Lookups",
					"value": "lookups"
				},
				{
					"name": "Marketplace",
					"value": "marketplace"
				},
				{
					"name": "Marketplace Algorithmia Named Entity Recognition",
					"value": "marketplace-algorithmia-named-entity-recognition"
				},
				{
					"name": "Marketplace Cadence Transcription",
					"value": "marketplace-cadence-transcription"
				},
				{
					"name": "Marketplace Cadence Translation",
					"value": "marketplace-cadence-translation"
				},
				{
					"name": "Marketplace Capio Speech To Text",
					"value": "marketplace-capio-speech-to-text"
				},
				{
					"name": "Marketplace Convriza Ababa",
					"value": "marketplace-convriza-ababa"
				},
				{
					"name": "Marketplace Deepgram Phrase Detector",
					"value": "marketplace-deepgram-phrase-detector"
				},
				{
					"name": "Marketplace Digital Segment Business Info",
					"value": "marketplace-digital-segment-business-info"
				},
				{
					"name": "Marketplace Facebook Offline Conversions",
					"value": "marketplace-facebook-offline-conversions"
				},
				{
					"name": "Marketplace Google Speech To Text",
					"value": "marketplace-google-speech-to-text"
				},
				{
					"name": "Marketplace Ibm Watson Message Insights",
					"value": "marketplace-ibm-watson-message-insights"
				},
				{
					"name": "Marketplace Ibm Watson Message Sentiment",
					"value": "marketplace-ibm-watson-message-sentiment"
				},
				{
					"name": "Marketplace Ibm Watson Recording Analysis",
					"value": "marketplace-ibm-watson-recording-analysis"
				},
				{
					"name": "Marketplace Ibm Watson Tone Analyzer",
					"value": "marketplace-ibm-watson-tone-analyzer"
				},
				{
					"name": "Marketplace Icehook Systems Scout",
					"value": "marketplace-icehook-systems-scout"
				},
				{
					"name": "Marketplace Infogroup Dataaxle Bizinfo",
					"value": "marketplace-infogroup-dataaxle-bizinfo"
				},
				{
					"name": "Marketplace Keen Io Contact Center Analytics",
					"value": "marketplace-keen-io-contact-center-analytics"
				},
				{
					"name": "Marketplace Marchex Cleancall",
					"value": "marketplace-marchex-cleancall"
				},
				{
					"name": "Marketplace Marchex Sentiment Analysis For Sms",
					"value": "marketplace-marchex-sentiment-analysis-for-sms"
				},
				{
					"name": "Marketplace Marketplace Nextcaller Social Id",
					"value": "marketplace-marketplace-nextcaller-social-id"
				},
				{
					"name": "Marketplace Mobile Commons Opt Out Classifier",
					"value": "marketplace-mobile-commons-opt-out-classifier"
				},
				{
					"name": "Marketplace Nexiwave Voicemail To Text",
					"value": "marketplace-nexiwave-voicemail-to-text"
				},
				{
					"name": "Marketplace Nextcaller Advanced Caller Identification",
					"value": "marketplace-nextcaller-advanced-caller-identification"
				},
				{
					"name": "Marketplace Nomorobo Spam Score",
					"value": "marketplace-nomorobo-spam-score"
				},
				{
					"name": "Marketplace Payfone Tcpa Compliance",
					"value": "marketplace-payfone-tcpa-compliance"
				},
				{
					"name": "Marketplace Remeeting Automatic Speech Recognition",
					"value": "marketplace-remeeting-automatic-speech-recognition"
				},
				{
					"name": "Marketplace Tcpa Defense Solutions Blacklist Feed",
					"value": "marketplace-tcpa-defense-solutions-blacklist-feed"
				},
				{
					"name": "Marketplace Telo Opencnam",
					"value": "marketplace-telo-opencnam"
				},
				{
					"name": "Marketplace Truecnam True Spam",
					"value": "marketplace-truecnam-true-spam"
				},
				{
					"name": "Marketplace Twilio Caller Name Lookup Us",
					"value": "marketplace-twilio-caller-name-lookup-us"
				},
				{
					"name": "Marketplace Twilio Carrier Information Lookup",
					"value": "marketplace-twilio-carrier-information-lookup"
				},
				{
					"name": "Marketplace Voicebase Pci",
					"value": "marketplace-voicebase-pci"
				},
				{
					"name": "Marketplace Voicebase Transcription",
					"value": "marketplace-voicebase-transcription"
				},
				{
					"name": "Marketplace Voicebase Transcription Custom Vocabulary",
					"value": "marketplace-voicebase-transcription-custom-vocabulary"
				},
				{
					"name": "Marketplace Whitepages Pro Caller Identification",
					"value": "marketplace-whitepages-pro-caller-identification"
				},
				{
					"name": "Marketplace Whitepages Pro Phone Intelligence",
					"value": "marketplace-whitepages-pro-phone-intelligence"
				},
				{
					"name": "Marketplace Whitepages Pro Phone Reputation",
					"value": "marketplace-whitepages-pro-phone-reputation"
				},
				{
					"name": "Marketplace Wolfarm Spoken Results",
					"value": "marketplace-wolfarm-spoken-results"
				},
				{
					"name": "Marketplace Wolfram Short Answer",
					"value": "marketplace-wolfram-short-answer"
				},
				{
					"name": "Marketplace Ytica Contact Center Reporting Analytics",
					"value": "marketplace-ytica-contact-center-reporting-analytics"
				},
				{
					"name": "Mediastorage",
					"value": "mediastorage"
				},
				{
					"name": "Mms",
					"value": "mms"
				},
				{
					"name": "Mms Inbound",
					"value": "mms-inbound"
				},
				{
					"name": "Mms Inbound Longcode",
					"value": "mms-inbound-longcode"
				},
				{
					"name": "Mms Inbound Shortcode",
					"value": "mms-inbound-shortcode"
				},
				{
					"name": "Mms Messages Carrierfees",
					"value": "mms-messages-carrierfees"
				},
				{
					"name": "Mms Outbound",
					"value": "mms-outbound"
				},
				{
					"name": "Mms Outbound Longcode",
					"value": "mms-outbound-longcode"
				},
				{
					"name": "Mms Outbound Shortcode",
					"value": "mms-outbound-shortcode"
				},
				{
					"name": "Monitor Reads",
					"value": "monitor-reads"
				},
				{
					"name": "Monitor Storage",
					"value": "monitor-storage"
				},
				{
					"name": "Monitor Writes",
					"value": "monitor-writes"
				},
				{
					"name": "Notify",
					"value": "notify"
				},
				{
					"name": "Notify Actions Attempts",
					"value": "notify-actions-attempts"
				},
				{
					"name": "Notify Channels",
					"value": "notify-channels"
				},
				{
					"name": "Number Format Lookups",
					"value": "number-format-lookups"
				},
				{
					"name": "Pchat",
					"value": "pchat"
				},
				{
					"name": "Pchat Users",
					"value": "pchat-users"
				},
				{
					"name": "Peer To Peer Rooms Participant Minutes",
					"value": "peer-to-peer-rooms-participant-minutes"
				},
				{
					"name": "Pfax",
					"value": "pfax"
				},
				{
					"name": "Pfax Minutes",
					"value": "pfax-minutes"
				},
				{
					"name": "Pfax Minutes Inbound",
					"value": "pfax-minutes-inbound"
				},
				{
					"name": "Pfax Minutes Outbound",
					"value": "pfax-minutes-outbound"
				},
				{
					"name": "Pfax Pages",
					"value": "pfax-pages"
				},
				{
					"name": "Phonenumbers",
					"value": "phonenumbers"
				},
				{
					"name": "Phonenumbers Cps",
					"value": "phonenumbers-cps"
				},
				{
					"name": "Phonenumbers Emergency",
					"value": "phonenumbers-emergency"
				},
				{
					"name": "Phonenumbers Local",
					"value": "phonenumbers-local"
				},
				{
					"name": "Phonenumbers Mobile",
					"value": "phonenumbers-mobile"
				},
				{
					"name": "Phonenumbers Setups",
					"value": "phonenumbers-setups"
				},
				{
					"name": "Phonenumbers Tollfree",
					"value": "phonenumbers-tollfree"
				},
				{
					"name": "Premiumsupport",
					"value": "premiumsupport"
				},
				{
					"name": "Proxy",
					"value": "proxy"
				},
				{
					"name": "Proxy Active Sessions",
					"value": "proxy-active-sessions"
				},
				{
					"name": "Pstnconnectivity",
					"value": "pstnconnectivity"
				},
				{
					"name": "Pv",
					"value": "pv"
				},
				{
					"name": "Pv Composition Media Downloaded",
					"value": "pv-composition-media-downloaded"
				},
				{
					"name": "Pv Composition Media Encrypted",
					"value": "pv-composition-media-encrypted"
				},
				{
					"name": "Pv Composition Media Stored",
					"value": "pv-composition-media-stored"
				},
				{
					"name": "Pv Composition Minutes",
					"value": "pv-composition-minutes"
				},
				{
					"name": "Pv Recording Compositions",
					"value": "pv-recording-compositions"
				},
				{
					"name": "Pv Room Participants",
					"value": "pv-room-participants"
				},
				{
					"name": "Pv Room Participants Au 1",
					"value": "pv-room-participants-au1"
				},
				{
					"name": "Pv Room Participants Br 1",
					"value": "pv-room-participants-br1"
				},
				{
					"name": "Pv Room Participants Ie 1",
					"value": "pv-room-participants-ie1"
				},
				{
					"name": "Pv Room Participants Jp 1",
					"value": "pv-room-participants-jp1"
				},
				{
					"name": "Pv Room Participants Sg 1",
					"value": "pv-room-participants-sg1"
				},
				{
					"name": "Pv Room Participants Us 1",
					"value": "pv-room-participants-us1"
				},
				{
					"name": "Pv Room Participants Us 2",
					"value": "pv-room-participants-us2"
				},
				{
					"name": "Pv Rooms",
					"value": "pv-rooms"
				},
				{
					"name": "Pv Sip Endpoint Registrations",
					"value": "pv-sip-endpoint-registrations"
				},
				{
					"name": "Recordings",
					"value": "recordings"
				},
				{
					"name": "Recordingstorage",
					"value": "recordingstorage"
				},
				{
					"name": "Rooms Group Bandwidth",
					"value": "rooms-group-bandwidth"
				},
				{
					"name": "Rooms Group Minutes",
					"value": "rooms-group-minutes"
				},
				{
					"name": "Rooms Peer To Peer Minutes",
					"value": "rooms-peer-to-peer-minutes"
				},
				{
					"name": "Shortcodes",
					"value": "shortcodes"
				},
				{
					"name": "Shortcodes Customerowned",
					"value": "shortcodes-customerowned"
				},
				{
					"name": "Shortcodes Mms Enablement",
					"value": "shortcodes-mms-enablement"
				},
				{
					"name": "Shortcodes Mps",
					"value": "shortcodes-mps"
				},
				{
					"name": "Shortcodes Random",
					"value": "shortcodes-random"
				},
				{
					"name": "Shortcodes Uk",
					"value": "shortcodes-uk"
				},
				{
					"name": "Shortcodes Vanity",
					"value": "shortcodes-vanity"
				},
				{
					"name": "Small Group Rooms",
					"value": "small-group-rooms"
				},
				{
					"name": "Small Group Rooms Data Track",
					"value": "small-group-rooms-data-track"
				},
				{
					"name": "Small Group Rooms Participant Minutes",
					"value": "small-group-rooms-participant-minutes"
				},
				{
					"name": "Sms",
					"value": "sms"
				},
				{
					"name": "Sms Inbound",
					"value": "sms-inbound"
				},
				{
					"name": "Sms Inbound Longcode",
					"value": "sms-inbound-longcode"
				},
				{
					"name": "Sms Inbound Shortcode",
					"value": "sms-inbound-shortcode"
				},
				{
					"name": "Sms Messages Carrierfees",
					"value": "sms-messages-carrierfees"
				},
				{
					"name": "Sms Messages Features",
					"value": "sms-messages-features"
				},
				{
					"name": "Sms Messages Features Senderid",
					"value": "sms-messages-features-senderid"
				},
				{
					"name": "Sms Outbound",
					"value": "sms-outbound"
				},
				{
					"name": "Sms Outbound Content Inspection",
					"value": "sms-outbound-content-inspection"
				},
				{
					"name": "Sms Outbound Longcode",
					"value": "sms-outbound-longcode"
				},
				{
					"name": "Sms Outbound Shortcode",
					"value": "sms-outbound-shortcode"
				},
				{
					"name": "Speech Recognition",
					"value": "speech-recognition"
				},
				{
					"name": "Studio Engagements",
					"value": "studio-engagements"
				},
				{
					"name": "Sync",
					"value": "sync"
				},
				{
					"name": "Sync Actions",
					"value": "sync-actions"
				},
				{
					"name": "Sync Endpoint Hours",
					"value": "sync-endpoint-hours"
				},
				{
					"name": "Sync Endpoint Hours Above Daily Cap",
					"value": "sync-endpoint-hours-above-daily-cap"
				},
				{
					"name": "Taskrouter Tasks",
					"value": "taskrouter-tasks"
				},
				{
					"name": "Totalprice",
					"value": "totalprice"
				},
				{
					"name": "Transcriptions",
					"value": "transcriptions"
				},
				{
					"name": "Trunking Cps",
					"value": "trunking-cps"
				},
				{
					"name": "Trunking Emergency Calls",
					"value": "trunking-emergency-calls"
				},
				{
					"name": "Trunking Origination",
					"value": "trunking-origination"
				},
				{
					"name": "Trunking Origination Local",
					"value": "trunking-origination-local"
				},
				{
					"name": "Trunking Origination Mobile",
					"value": "trunking-origination-mobile"
				},
				{
					"name": "Trunking Origination Tollfree",
					"value": "trunking-origination-tollfree"
				},
				{
					"name": "Trunking Recordings",
					"value": "trunking-recordings"
				},
				{
					"name": "Trunking Secure",
					"value": "trunking-secure"
				},
				{
					"name": "Trunking Termination",
					"value": "trunking-termination"
				},
				{
					"name": "Turnmegabytes",
					"value": "turnmegabytes"
				},
				{
					"name": "Turnmegabytes Australia",
					"value": "turnmegabytes-australia"
				},
				{
					"name": "Turnmegabytes Brasil",
					"value": "turnmegabytes-brasil"
				},
				{
					"name": "Turnmegabytes Germany",
					"value": "turnmegabytes-germany"
				},
				{
					"name": "Turnmegabytes India",
					"value": "turnmegabytes-india"
				},
				{
					"name": "Turnmegabytes Ireland",
					"value": "turnmegabytes-ireland"
				},
				{
					"name": "Turnmegabytes Japan",
					"value": "turnmegabytes-japan"
				},
				{
					"name": "Turnmegabytes Singapore",
					"value": "turnmegabytes-singapore"
				},
				{
					"name": "Turnmegabytes Useast",
					"value": "turnmegabytes-useast"
				},
				{
					"name": "Turnmegabytes Uswest",
					"value": "turnmegabytes-uswest"
				},
				{
					"name": "Twilio Interconnect",
					"value": "twilio-interconnect"
				},
				{
					"name": "Verify Push",
					"value": "verify-push"
				},
				{
					"name": "Verify Totp",
					"value": "verify-totp"
				},
				{
					"name": "Verify Whatsapp Conversations Business Initiated",
					"value": "verify-whatsapp-conversations-business-initiated"
				},
				{
					"name": "Video Recordings",
					"value": "video-recordings"
				},
				{
					"name": "Virtual Agent",
					"value": "virtual-agent"
				},
				{
					"name": "Voice Insights",
					"value": "voice-insights"
				},
				{
					"name": "Voice Insights Client Insights On Demand Minute",
					"value": "voice-insights-client-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Ptsn Insights On Demand Minute",
					"value": "voice-insights-ptsn-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Sip Interface Insights On Demand Minute",
					"value": "voice-insights-sip-interface-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Sip Trunking Insights On Demand Minute",
					"value": "voice-insights-sip-trunking-insights-on-demand-minute"
				},
				{
					"name": "Wireless",
					"value": "wireless"
				},
				{
					"name": "Wireless Orders",
					"value": "wireless-orders"
				},
				{
					"name": "Wireless Orders Artwork",
					"value": "wireless-orders-artwork"
				},
				{
					"name": "Wireless Orders Bulk",
					"value": "wireless-orders-bulk"
				},
				{
					"name": "Wireless Orders Esim",
					"value": "wireless-orders-esim"
				},
				{
					"name": "Wireless Orders Starter",
					"value": "wireless-orders-starter"
				},
				{
					"name": "Wireless Usage",
					"value": "wireless-usage"
				},
				{
					"name": "Wireless Usage Commands",
					"value": "wireless-usage-commands"
				},
				{
					"name": "Wireless Usage Commands Africa",
					"value": "wireless-usage-commands-africa"
				},
				{
					"name": "Wireless Usage Commands Asia",
					"value": "wireless-usage-commands-asia"
				},
				{
					"name": "Wireless Usage Commands Centralandsouthamerica",
					"value": "wireless-usage-commands-centralandsouthamerica"
				},
				{
					"name": "Wireless Usage Commands Europe",
					"value": "wireless-usage-commands-europe"
				},
				{
					"name": "Wireless Usage Commands Home",
					"value": "wireless-usage-commands-home"
				},
				{
					"name": "Wireless Usage Commands Northamerica",
					"value": "wireless-usage-commands-northamerica"
				},
				{
					"name": "Wireless Usage Commands Oceania",
					"value": "wireless-usage-commands-oceania"
				},
				{
					"name": "Wireless Usage Commands Roaming",
					"value": "wireless-usage-commands-roaming"
				},
				{
					"name": "Wireless Usage Data",
					"value": "wireless-usage-data"
				},
				{
					"name": "Wireless Usage Data Africa",
					"value": "wireless-usage-data-africa"
				},
				{
					"name": "Wireless Usage Data Asia",
					"value": "wireless-usage-data-asia"
				},
				{
					"name": "Wireless Usage Data Centralandsouthamerica",
					"value": "wireless-usage-data-centralandsouthamerica"
				},
				{
					"name": "Wireless Usage Data Custom Additionalmb",
					"value": "wireless-usage-data-custom-additionalmb"
				},
				{
					"name": "Wireless Usage Data Custom First 5 Mb",
					"value": "wireless-usage-data-custom-first5mb"
				},
				{
					"name": "Wireless Usage Data Domestic Roaming",
					"value": "wireless-usage-data-domestic-roaming"
				},
				{
					"name": "Wireless Usage Data Europe",
					"value": "wireless-usage-data-europe"
				},
				{
					"name": "Wireless Usage Data Individual Additionalgb",
					"value": "wireless-usage-data-individual-additionalgb"
				},
				{
					"name": "Wireless Usage Data Individual Firstgb",
					"value": "wireless-usage-data-individual-firstgb"
				},
				{
					"name": "Wireless Usage Data International Roaming Canada",
					"value": "wireless-usage-data-international-roaming-canada"
				},
				{
					"name": "Wireless Usage Data International Roaming India",
					"value": "wireless-usage-data-international-roaming-india"
				},
				{
					"name": "Wireless Usage Data International Roaming Mexico",
					"value": "wireless-usage-data-international-roaming-mexico"
				},
				{
					"name": "Wireless Usage Data Northamerica",
					"value": "wireless-usage-data-northamerica"
				},
				{
					"name": "Wireless Usage Data Oceania",
					"value": "wireless-usage-data-oceania"
				},
				{
					"name": "Wireless Usage Data Pooled",
					"value": "wireless-usage-data-pooled"
				},
				{
					"name": "Wireless Usage Data Pooled Downlink",
					"value": "wireless-usage-data-pooled-downlink"
				},
				{
					"name": "Wireless Usage Data Pooled Uplink",
					"value": "wireless-usage-data-pooled-uplink"
				},
				{
					"name": "Wireless Usage Mrc",
					"value": "wireless-usage-mrc"
				},
				{
					"name": "Wireless Usage Mrc Custom",
					"value": "wireless-usage-mrc-custom"
				},
				{
					"name": "Wireless Usage Mrc Individual",
					"value": "wireless-usage-mrc-individual"
				},
				{
					"name": "Wireless Usage Mrc Pooled",
					"value": "wireless-usage-mrc-pooled"
				},
				{
					"name": "Wireless Usage Mrc Suspended",
					"value": "wireless-usage-mrc-suspended"
				},
				{
					"name": "Wireless Usage Sms",
					"value": "wireless-usage-sms"
				},
				{
					"name": "Wireless Usage Voice",
					"value": "wireless-usage-voice"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Category",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record All Time"
					]
				}
			}
		},
		{
			"displayName": "Start Date",
			"name": "StartDate",
			"description": "Only include usage that has occurred on or after this date. Specify the date in GMT and format as `YYYY-MM-DD`. You can also specify offsets from the current date, such as: `-30days`, which will set the start date to be 30 days before the current date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StartDate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record All Time"
					]
				}
			}
		},
		{
			"displayName": "End Date",
			"name": "EndDate",
			"description": "Only include usage that occurred on or before this date. Specify the date in GMT and format as `YYYY-MM-DD`.  You can also specify offsets from the current date, such as: `+30days`, which will set the end date to 30 days from the current date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EndDate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record All Time"
					]
				}
			}
		},
		{
			"displayName": "Include Subaccounts",
			"name": "IncludeSubaccounts",
			"description": "Whether to include usage from the master account and all its subaccounts. Can be: `true` (the default) to include usage from the master account and all subaccounts or `false` to retrieve usage from only the specified account.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "IncludeSubaccounts",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record All Time"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record All Time"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record All Time"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record All Time"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record All Time"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Usage/Records/Daily.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Daily"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the UsageRecord resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Daily"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "Category",
			"description": "The [usage category](https://www.twilio.com/docs/usage/api/usage-record#usage-categories) of the UsageRecord resources to read. Only UsageRecord resources in the specified category are retrieved.",
			"default": "a2p-registration-fees",
			"type": "options",
			"options": [
				{
					"name": "A 2 P Registration Fees",
					"value": "a2p-registration-fees"
				},
				{
					"name": "Agent Conference",
					"value": "agent-conference"
				},
				{
					"name": "Amazon Polly",
					"value": "amazon-polly"
				},
				{
					"name": "Answering Machine Detection",
					"value": "answering-machine-detection"
				},
				{
					"name": "Authy Authentications",
					"value": "authy-authentications"
				},
				{
					"name": "Authy Calls Outbound",
					"value": "authy-calls-outbound"
				},
				{
					"name": "Authy Monthly Fees",
					"value": "authy-monthly-fees"
				},
				{
					"name": "Authy Phone Intelligence",
					"value": "authy-phone-intelligence"
				},
				{
					"name": "Authy Phone Verifications",
					"value": "authy-phone-verifications"
				},
				{
					"name": "Authy Sms Outbound",
					"value": "authy-sms-outbound"
				},
				{
					"name": "Call Progess Events",
					"value": "call-progess-events"
				},
				{
					"name": "Calleridlookups",
					"value": "calleridlookups"
				},
				{
					"name": "Calls",
					"value": "calls"
				},
				{
					"name": "Calls Client",
					"value": "calls-client"
				},
				{
					"name": "Calls Globalconference",
					"value": "calls-globalconference"
				},
				{
					"name": "Calls Inbound",
					"value": "calls-inbound"
				},
				{
					"name": "Calls Inbound Local",
					"value": "calls-inbound-local"
				},
				{
					"name": "Calls Inbound Mobile",
					"value": "calls-inbound-mobile"
				},
				{
					"name": "Calls Inbound Tollfree",
					"value": "calls-inbound-tollfree"
				},
				{
					"name": "Calls Outbound",
					"value": "calls-outbound"
				},
				{
					"name": "Calls Pay Verb Transactions",
					"value": "calls-pay-verb-transactions"
				},
				{
					"name": "Calls Recordings",
					"value": "calls-recordings"
				},
				{
					"name": "Calls Sip",
					"value": "calls-sip"
				},
				{
					"name": "Calls Sip Inbound",
					"value": "calls-sip-inbound"
				},
				{
					"name": "Calls Sip Outbound",
					"value": "calls-sip-outbound"
				},
				{
					"name": "Calls Transfers",
					"value": "calls-transfers"
				},
				{
					"name": "Carrier Lookups",
					"value": "carrier-lookups"
				},
				{
					"name": "Conversations",
					"value": "conversations"
				},
				{
					"name": "Conversations Api Requests",
					"value": "conversations-api-requests"
				},
				{
					"name": "Conversations Conversation Events",
					"value": "conversations-conversation-events"
				},
				{
					"name": "Conversations Endpoint Connectivity",
					"value": "conversations-endpoint-connectivity"
				},
				{
					"name": "Conversations Events",
					"value": "conversations-events"
				},
				{
					"name": "Conversations Participant Events",
					"value": "conversations-participant-events"
				},
				{
					"name": "Conversations Participants",
					"value": "conversations-participants"
				},
				{
					"name": "Cps",
					"value": "cps"
				},
				{
					"name": "Flex Usage",
					"value": "flex-usage"
				},
				{
					"name": "Fraud Lookups",
					"value": "fraud-lookups"
				},
				{
					"name": "Group Rooms",
					"value": "group-rooms"
				},
				{
					"name": "Group Rooms Data Track",
					"value": "group-rooms-data-track"
				},
				{
					"name": "Group Rooms Encrypted Media Recorded",
					"value": "group-rooms-encrypted-media-recorded"
				},
				{
					"name": "Group Rooms Media Downloaded",
					"value": "group-rooms-media-downloaded"
				},
				{
					"name": "Group Rooms Media Recorded",
					"value": "group-rooms-media-recorded"
				},
				{
					"name": "Group Rooms Media Routed",
					"value": "group-rooms-media-routed"
				},
				{
					"name": "Group Rooms Media Stored",
					"value": "group-rooms-media-stored"
				},
				{
					"name": "Group Rooms Participant Minutes",
					"value": "group-rooms-participant-minutes"
				},
				{
					"name": "Group Rooms Recorded Minutes",
					"value": "group-rooms-recorded-minutes"
				},
				{
					"name": "Imp V 1 Usage",
					"value": "imp-v1-usage"
				},
				{
					"name": "Lookups",
					"value": "lookups"
				},
				{
					"name": "Marketplace",
					"value": "marketplace"
				},
				{
					"name": "Marketplace Algorithmia Named Entity Recognition",
					"value": "marketplace-algorithmia-named-entity-recognition"
				},
				{
					"name": "Marketplace Cadence Transcription",
					"value": "marketplace-cadence-transcription"
				},
				{
					"name": "Marketplace Cadence Translation",
					"value": "marketplace-cadence-translation"
				},
				{
					"name": "Marketplace Capio Speech To Text",
					"value": "marketplace-capio-speech-to-text"
				},
				{
					"name": "Marketplace Convriza Ababa",
					"value": "marketplace-convriza-ababa"
				},
				{
					"name": "Marketplace Deepgram Phrase Detector",
					"value": "marketplace-deepgram-phrase-detector"
				},
				{
					"name": "Marketplace Digital Segment Business Info",
					"value": "marketplace-digital-segment-business-info"
				},
				{
					"name": "Marketplace Facebook Offline Conversions",
					"value": "marketplace-facebook-offline-conversions"
				},
				{
					"name": "Marketplace Google Speech To Text",
					"value": "marketplace-google-speech-to-text"
				},
				{
					"name": "Marketplace Ibm Watson Message Insights",
					"value": "marketplace-ibm-watson-message-insights"
				},
				{
					"name": "Marketplace Ibm Watson Message Sentiment",
					"value": "marketplace-ibm-watson-message-sentiment"
				},
				{
					"name": "Marketplace Ibm Watson Recording Analysis",
					"value": "marketplace-ibm-watson-recording-analysis"
				},
				{
					"name": "Marketplace Ibm Watson Tone Analyzer",
					"value": "marketplace-ibm-watson-tone-analyzer"
				},
				{
					"name": "Marketplace Icehook Systems Scout",
					"value": "marketplace-icehook-systems-scout"
				},
				{
					"name": "Marketplace Infogroup Dataaxle Bizinfo",
					"value": "marketplace-infogroup-dataaxle-bizinfo"
				},
				{
					"name": "Marketplace Keen Io Contact Center Analytics",
					"value": "marketplace-keen-io-contact-center-analytics"
				},
				{
					"name": "Marketplace Marchex Cleancall",
					"value": "marketplace-marchex-cleancall"
				},
				{
					"name": "Marketplace Marchex Sentiment Analysis For Sms",
					"value": "marketplace-marchex-sentiment-analysis-for-sms"
				},
				{
					"name": "Marketplace Marketplace Nextcaller Social Id",
					"value": "marketplace-marketplace-nextcaller-social-id"
				},
				{
					"name": "Marketplace Mobile Commons Opt Out Classifier",
					"value": "marketplace-mobile-commons-opt-out-classifier"
				},
				{
					"name": "Marketplace Nexiwave Voicemail To Text",
					"value": "marketplace-nexiwave-voicemail-to-text"
				},
				{
					"name": "Marketplace Nextcaller Advanced Caller Identification",
					"value": "marketplace-nextcaller-advanced-caller-identification"
				},
				{
					"name": "Marketplace Nomorobo Spam Score",
					"value": "marketplace-nomorobo-spam-score"
				},
				{
					"name": "Marketplace Payfone Tcpa Compliance",
					"value": "marketplace-payfone-tcpa-compliance"
				},
				{
					"name": "Marketplace Remeeting Automatic Speech Recognition",
					"value": "marketplace-remeeting-automatic-speech-recognition"
				},
				{
					"name": "Marketplace Tcpa Defense Solutions Blacklist Feed",
					"value": "marketplace-tcpa-defense-solutions-blacklist-feed"
				},
				{
					"name": "Marketplace Telo Opencnam",
					"value": "marketplace-telo-opencnam"
				},
				{
					"name": "Marketplace Truecnam True Spam",
					"value": "marketplace-truecnam-true-spam"
				},
				{
					"name": "Marketplace Twilio Caller Name Lookup Us",
					"value": "marketplace-twilio-caller-name-lookup-us"
				},
				{
					"name": "Marketplace Twilio Carrier Information Lookup",
					"value": "marketplace-twilio-carrier-information-lookup"
				},
				{
					"name": "Marketplace Voicebase Pci",
					"value": "marketplace-voicebase-pci"
				},
				{
					"name": "Marketplace Voicebase Transcription",
					"value": "marketplace-voicebase-transcription"
				},
				{
					"name": "Marketplace Voicebase Transcription Custom Vocabulary",
					"value": "marketplace-voicebase-transcription-custom-vocabulary"
				},
				{
					"name": "Marketplace Whitepages Pro Caller Identification",
					"value": "marketplace-whitepages-pro-caller-identification"
				},
				{
					"name": "Marketplace Whitepages Pro Phone Intelligence",
					"value": "marketplace-whitepages-pro-phone-intelligence"
				},
				{
					"name": "Marketplace Whitepages Pro Phone Reputation",
					"value": "marketplace-whitepages-pro-phone-reputation"
				},
				{
					"name": "Marketplace Wolfarm Spoken Results",
					"value": "marketplace-wolfarm-spoken-results"
				},
				{
					"name": "Marketplace Wolfram Short Answer",
					"value": "marketplace-wolfram-short-answer"
				},
				{
					"name": "Marketplace Ytica Contact Center Reporting Analytics",
					"value": "marketplace-ytica-contact-center-reporting-analytics"
				},
				{
					"name": "Mediastorage",
					"value": "mediastorage"
				},
				{
					"name": "Mms",
					"value": "mms"
				},
				{
					"name": "Mms Inbound",
					"value": "mms-inbound"
				},
				{
					"name": "Mms Inbound Longcode",
					"value": "mms-inbound-longcode"
				},
				{
					"name": "Mms Inbound Shortcode",
					"value": "mms-inbound-shortcode"
				},
				{
					"name": "Mms Messages Carrierfees",
					"value": "mms-messages-carrierfees"
				},
				{
					"name": "Mms Outbound",
					"value": "mms-outbound"
				},
				{
					"name": "Mms Outbound Longcode",
					"value": "mms-outbound-longcode"
				},
				{
					"name": "Mms Outbound Shortcode",
					"value": "mms-outbound-shortcode"
				},
				{
					"name": "Monitor Reads",
					"value": "monitor-reads"
				},
				{
					"name": "Monitor Storage",
					"value": "monitor-storage"
				},
				{
					"name": "Monitor Writes",
					"value": "monitor-writes"
				},
				{
					"name": "Notify",
					"value": "notify"
				},
				{
					"name": "Notify Actions Attempts",
					"value": "notify-actions-attempts"
				},
				{
					"name": "Notify Channels",
					"value": "notify-channels"
				},
				{
					"name": "Number Format Lookups",
					"value": "number-format-lookups"
				},
				{
					"name": "Pchat",
					"value": "pchat"
				},
				{
					"name": "Pchat Users",
					"value": "pchat-users"
				},
				{
					"name": "Peer To Peer Rooms Participant Minutes",
					"value": "peer-to-peer-rooms-participant-minutes"
				},
				{
					"name": "Pfax",
					"value": "pfax"
				},
				{
					"name": "Pfax Minutes",
					"value": "pfax-minutes"
				},
				{
					"name": "Pfax Minutes Inbound",
					"value": "pfax-minutes-inbound"
				},
				{
					"name": "Pfax Minutes Outbound",
					"value": "pfax-minutes-outbound"
				},
				{
					"name": "Pfax Pages",
					"value": "pfax-pages"
				},
				{
					"name": "Phonenumbers",
					"value": "phonenumbers"
				},
				{
					"name": "Phonenumbers Cps",
					"value": "phonenumbers-cps"
				},
				{
					"name": "Phonenumbers Emergency",
					"value": "phonenumbers-emergency"
				},
				{
					"name": "Phonenumbers Local",
					"value": "phonenumbers-local"
				},
				{
					"name": "Phonenumbers Mobile",
					"value": "phonenumbers-mobile"
				},
				{
					"name": "Phonenumbers Setups",
					"value": "phonenumbers-setups"
				},
				{
					"name": "Phonenumbers Tollfree",
					"value": "phonenumbers-tollfree"
				},
				{
					"name": "Premiumsupport",
					"value": "premiumsupport"
				},
				{
					"name": "Proxy",
					"value": "proxy"
				},
				{
					"name": "Proxy Active Sessions",
					"value": "proxy-active-sessions"
				},
				{
					"name": "Pstnconnectivity",
					"value": "pstnconnectivity"
				},
				{
					"name": "Pv",
					"value": "pv"
				},
				{
					"name": "Pv Composition Media Downloaded",
					"value": "pv-composition-media-downloaded"
				},
				{
					"name": "Pv Composition Media Encrypted",
					"value": "pv-composition-media-encrypted"
				},
				{
					"name": "Pv Composition Media Stored",
					"value": "pv-composition-media-stored"
				},
				{
					"name": "Pv Composition Minutes",
					"value": "pv-composition-minutes"
				},
				{
					"name": "Pv Recording Compositions",
					"value": "pv-recording-compositions"
				},
				{
					"name": "Pv Room Participants",
					"value": "pv-room-participants"
				},
				{
					"name": "Pv Room Participants Au 1",
					"value": "pv-room-participants-au1"
				},
				{
					"name": "Pv Room Participants Br 1",
					"value": "pv-room-participants-br1"
				},
				{
					"name": "Pv Room Participants Ie 1",
					"value": "pv-room-participants-ie1"
				},
				{
					"name": "Pv Room Participants Jp 1",
					"value": "pv-room-participants-jp1"
				},
				{
					"name": "Pv Room Participants Sg 1",
					"value": "pv-room-participants-sg1"
				},
				{
					"name": "Pv Room Participants Us 1",
					"value": "pv-room-participants-us1"
				},
				{
					"name": "Pv Room Participants Us 2",
					"value": "pv-room-participants-us2"
				},
				{
					"name": "Pv Rooms",
					"value": "pv-rooms"
				},
				{
					"name": "Pv Sip Endpoint Registrations",
					"value": "pv-sip-endpoint-registrations"
				},
				{
					"name": "Recordings",
					"value": "recordings"
				},
				{
					"name": "Recordingstorage",
					"value": "recordingstorage"
				},
				{
					"name": "Rooms Group Bandwidth",
					"value": "rooms-group-bandwidth"
				},
				{
					"name": "Rooms Group Minutes",
					"value": "rooms-group-minutes"
				},
				{
					"name": "Rooms Peer To Peer Minutes",
					"value": "rooms-peer-to-peer-minutes"
				},
				{
					"name": "Shortcodes",
					"value": "shortcodes"
				},
				{
					"name": "Shortcodes Customerowned",
					"value": "shortcodes-customerowned"
				},
				{
					"name": "Shortcodes Mms Enablement",
					"value": "shortcodes-mms-enablement"
				},
				{
					"name": "Shortcodes Mps",
					"value": "shortcodes-mps"
				},
				{
					"name": "Shortcodes Random",
					"value": "shortcodes-random"
				},
				{
					"name": "Shortcodes Uk",
					"value": "shortcodes-uk"
				},
				{
					"name": "Shortcodes Vanity",
					"value": "shortcodes-vanity"
				},
				{
					"name": "Small Group Rooms",
					"value": "small-group-rooms"
				},
				{
					"name": "Small Group Rooms Data Track",
					"value": "small-group-rooms-data-track"
				},
				{
					"name": "Small Group Rooms Participant Minutes",
					"value": "small-group-rooms-participant-minutes"
				},
				{
					"name": "Sms",
					"value": "sms"
				},
				{
					"name": "Sms Inbound",
					"value": "sms-inbound"
				},
				{
					"name": "Sms Inbound Longcode",
					"value": "sms-inbound-longcode"
				},
				{
					"name": "Sms Inbound Shortcode",
					"value": "sms-inbound-shortcode"
				},
				{
					"name": "Sms Messages Carrierfees",
					"value": "sms-messages-carrierfees"
				},
				{
					"name": "Sms Messages Features",
					"value": "sms-messages-features"
				},
				{
					"name": "Sms Messages Features Senderid",
					"value": "sms-messages-features-senderid"
				},
				{
					"name": "Sms Outbound",
					"value": "sms-outbound"
				},
				{
					"name": "Sms Outbound Content Inspection",
					"value": "sms-outbound-content-inspection"
				},
				{
					"name": "Sms Outbound Longcode",
					"value": "sms-outbound-longcode"
				},
				{
					"name": "Sms Outbound Shortcode",
					"value": "sms-outbound-shortcode"
				},
				{
					"name": "Speech Recognition",
					"value": "speech-recognition"
				},
				{
					"name": "Studio Engagements",
					"value": "studio-engagements"
				},
				{
					"name": "Sync",
					"value": "sync"
				},
				{
					"name": "Sync Actions",
					"value": "sync-actions"
				},
				{
					"name": "Sync Endpoint Hours",
					"value": "sync-endpoint-hours"
				},
				{
					"name": "Sync Endpoint Hours Above Daily Cap",
					"value": "sync-endpoint-hours-above-daily-cap"
				},
				{
					"name": "Taskrouter Tasks",
					"value": "taskrouter-tasks"
				},
				{
					"name": "Totalprice",
					"value": "totalprice"
				},
				{
					"name": "Transcriptions",
					"value": "transcriptions"
				},
				{
					"name": "Trunking Cps",
					"value": "trunking-cps"
				},
				{
					"name": "Trunking Emergency Calls",
					"value": "trunking-emergency-calls"
				},
				{
					"name": "Trunking Origination",
					"value": "trunking-origination"
				},
				{
					"name": "Trunking Origination Local",
					"value": "trunking-origination-local"
				},
				{
					"name": "Trunking Origination Mobile",
					"value": "trunking-origination-mobile"
				},
				{
					"name": "Trunking Origination Tollfree",
					"value": "trunking-origination-tollfree"
				},
				{
					"name": "Trunking Recordings",
					"value": "trunking-recordings"
				},
				{
					"name": "Trunking Secure",
					"value": "trunking-secure"
				},
				{
					"name": "Trunking Termination",
					"value": "trunking-termination"
				},
				{
					"name": "Turnmegabytes",
					"value": "turnmegabytes"
				},
				{
					"name": "Turnmegabytes Australia",
					"value": "turnmegabytes-australia"
				},
				{
					"name": "Turnmegabytes Brasil",
					"value": "turnmegabytes-brasil"
				},
				{
					"name": "Turnmegabytes Germany",
					"value": "turnmegabytes-germany"
				},
				{
					"name": "Turnmegabytes India",
					"value": "turnmegabytes-india"
				},
				{
					"name": "Turnmegabytes Ireland",
					"value": "turnmegabytes-ireland"
				},
				{
					"name": "Turnmegabytes Japan",
					"value": "turnmegabytes-japan"
				},
				{
					"name": "Turnmegabytes Singapore",
					"value": "turnmegabytes-singapore"
				},
				{
					"name": "Turnmegabytes Useast",
					"value": "turnmegabytes-useast"
				},
				{
					"name": "Turnmegabytes Uswest",
					"value": "turnmegabytes-uswest"
				},
				{
					"name": "Twilio Interconnect",
					"value": "twilio-interconnect"
				},
				{
					"name": "Verify Push",
					"value": "verify-push"
				},
				{
					"name": "Verify Totp",
					"value": "verify-totp"
				},
				{
					"name": "Verify Whatsapp Conversations Business Initiated",
					"value": "verify-whatsapp-conversations-business-initiated"
				},
				{
					"name": "Video Recordings",
					"value": "video-recordings"
				},
				{
					"name": "Virtual Agent",
					"value": "virtual-agent"
				},
				{
					"name": "Voice Insights",
					"value": "voice-insights"
				},
				{
					"name": "Voice Insights Client Insights On Demand Minute",
					"value": "voice-insights-client-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Ptsn Insights On Demand Minute",
					"value": "voice-insights-ptsn-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Sip Interface Insights On Demand Minute",
					"value": "voice-insights-sip-interface-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Sip Trunking Insights On Demand Minute",
					"value": "voice-insights-sip-trunking-insights-on-demand-minute"
				},
				{
					"name": "Wireless",
					"value": "wireless"
				},
				{
					"name": "Wireless Orders",
					"value": "wireless-orders"
				},
				{
					"name": "Wireless Orders Artwork",
					"value": "wireless-orders-artwork"
				},
				{
					"name": "Wireless Orders Bulk",
					"value": "wireless-orders-bulk"
				},
				{
					"name": "Wireless Orders Esim",
					"value": "wireless-orders-esim"
				},
				{
					"name": "Wireless Orders Starter",
					"value": "wireless-orders-starter"
				},
				{
					"name": "Wireless Usage",
					"value": "wireless-usage"
				},
				{
					"name": "Wireless Usage Commands",
					"value": "wireless-usage-commands"
				},
				{
					"name": "Wireless Usage Commands Africa",
					"value": "wireless-usage-commands-africa"
				},
				{
					"name": "Wireless Usage Commands Asia",
					"value": "wireless-usage-commands-asia"
				},
				{
					"name": "Wireless Usage Commands Centralandsouthamerica",
					"value": "wireless-usage-commands-centralandsouthamerica"
				},
				{
					"name": "Wireless Usage Commands Europe",
					"value": "wireless-usage-commands-europe"
				},
				{
					"name": "Wireless Usage Commands Home",
					"value": "wireless-usage-commands-home"
				},
				{
					"name": "Wireless Usage Commands Northamerica",
					"value": "wireless-usage-commands-northamerica"
				},
				{
					"name": "Wireless Usage Commands Oceania",
					"value": "wireless-usage-commands-oceania"
				},
				{
					"name": "Wireless Usage Commands Roaming",
					"value": "wireless-usage-commands-roaming"
				},
				{
					"name": "Wireless Usage Data",
					"value": "wireless-usage-data"
				},
				{
					"name": "Wireless Usage Data Africa",
					"value": "wireless-usage-data-africa"
				},
				{
					"name": "Wireless Usage Data Asia",
					"value": "wireless-usage-data-asia"
				},
				{
					"name": "Wireless Usage Data Centralandsouthamerica",
					"value": "wireless-usage-data-centralandsouthamerica"
				},
				{
					"name": "Wireless Usage Data Custom Additionalmb",
					"value": "wireless-usage-data-custom-additionalmb"
				},
				{
					"name": "Wireless Usage Data Custom First 5 Mb",
					"value": "wireless-usage-data-custom-first5mb"
				},
				{
					"name": "Wireless Usage Data Domestic Roaming",
					"value": "wireless-usage-data-domestic-roaming"
				},
				{
					"name": "Wireless Usage Data Europe",
					"value": "wireless-usage-data-europe"
				},
				{
					"name": "Wireless Usage Data Individual Additionalgb",
					"value": "wireless-usage-data-individual-additionalgb"
				},
				{
					"name": "Wireless Usage Data Individual Firstgb",
					"value": "wireless-usage-data-individual-firstgb"
				},
				{
					"name": "Wireless Usage Data International Roaming Canada",
					"value": "wireless-usage-data-international-roaming-canada"
				},
				{
					"name": "Wireless Usage Data International Roaming India",
					"value": "wireless-usage-data-international-roaming-india"
				},
				{
					"name": "Wireless Usage Data International Roaming Mexico",
					"value": "wireless-usage-data-international-roaming-mexico"
				},
				{
					"name": "Wireless Usage Data Northamerica",
					"value": "wireless-usage-data-northamerica"
				},
				{
					"name": "Wireless Usage Data Oceania",
					"value": "wireless-usage-data-oceania"
				},
				{
					"name": "Wireless Usage Data Pooled",
					"value": "wireless-usage-data-pooled"
				},
				{
					"name": "Wireless Usage Data Pooled Downlink",
					"value": "wireless-usage-data-pooled-downlink"
				},
				{
					"name": "Wireless Usage Data Pooled Uplink",
					"value": "wireless-usage-data-pooled-uplink"
				},
				{
					"name": "Wireless Usage Mrc",
					"value": "wireless-usage-mrc"
				},
				{
					"name": "Wireless Usage Mrc Custom",
					"value": "wireless-usage-mrc-custom"
				},
				{
					"name": "Wireless Usage Mrc Individual",
					"value": "wireless-usage-mrc-individual"
				},
				{
					"name": "Wireless Usage Mrc Pooled",
					"value": "wireless-usage-mrc-pooled"
				},
				{
					"name": "Wireless Usage Mrc Suspended",
					"value": "wireless-usage-mrc-suspended"
				},
				{
					"name": "Wireless Usage Sms",
					"value": "wireless-usage-sms"
				},
				{
					"name": "Wireless Usage Voice",
					"value": "wireless-usage-voice"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Category",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Daily"
					]
				}
			}
		},
		{
			"displayName": "Start Date",
			"name": "StartDate",
			"description": "Only include usage that has occurred on or after this date. Specify the date in GMT and format as `YYYY-MM-DD`. You can also specify offsets from the current date, such as: `-30days`, which will set the start date to be 30 days before the current date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StartDate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Daily"
					]
				}
			}
		},
		{
			"displayName": "End Date",
			"name": "EndDate",
			"description": "Only include usage that occurred on or before this date. Specify the date in GMT and format as `YYYY-MM-DD`.  You can also specify offsets from the current date, such as: `+30days`, which will set the end date to 30 days from the current date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EndDate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Daily"
					]
				}
			}
		},
		{
			"displayName": "Include Subaccounts",
			"name": "IncludeSubaccounts",
			"description": "Whether to include usage from the master account and all its subaccounts. Can be: `true` (the default) to include usage from the master account and all subaccounts or `false` to retrieve usage from only the specified account.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "IncludeSubaccounts",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Daily"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Daily"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Daily"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Daily"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Daily"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Usage/Records/LastMonth.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Last Month"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the UsageRecord resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Last Month"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "Category",
			"description": "The [usage category](https://www.twilio.com/docs/usage/api/usage-record#usage-categories) of the UsageRecord resources to read. Only UsageRecord resources in the specified category are retrieved.",
			"default": "a2p-registration-fees",
			"type": "options",
			"options": [
				{
					"name": "A 2 P Registration Fees",
					"value": "a2p-registration-fees"
				},
				{
					"name": "Agent Conference",
					"value": "agent-conference"
				},
				{
					"name": "Amazon Polly",
					"value": "amazon-polly"
				},
				{
					"name": "Answering Machine Detection",
					"value": "answering-machine-detection"
				},
				{
					"name": "Authy Authentications",
					"value": "authy-authentications"
				},
				{
					"name": "Authy Calls Outbound",
					"value": "authy-calls-outbound"
				},
				{
					"name": "Authy Monthly Fees",
					"value": "authy-monthly-fees"
				},
				{
					"name": "Authy Phone Intelligence",
					"value": "authy-phone-intelligence"
				},
				{
					"name": "Authy Phone Verifications",
					"value": "authy-phone-verifications"
				},
				{
					"name": "Authy Sms Outbound",
					"value": "authy-sms-outbound"
				},
				{
					"name": "Call Progess Events",
					"value": "call-progess-events"
				},
				{
					"name": "Calleridlookups",
					"value": "calleridlookups"
				},
				{
					"name": "Calls",
					"value": "calls"
				},
				{
					"name": "Calls Client",
					"value": "calls-client"
				},
				{
					"name": "Calls Globalconference",
					"value": "calls-globalconference"
				},
				{
					"name": "Calls Inbound",
					"value": "calls-inbound"
				},
				{
					"name": "Calls Inbound Local",
					"value": "calls-inbound-local"
				},
				{
					"name": "Calls Inbound Mobile",
					"value": "calls-inbound-mobile"
				},
				{
					"name": "Calls Inbound Tollfree",
					"value": "calls-inbound-tollfree"
				},
				{
					"name": "Calls Outbound",
					"value": "calls-outbound"
				},
				{
					"name": "Calls Pay Verb Transactions",
					"value": "calls-pay-verb-transactions"
				},
				{
					"name": "Calls Recordings",
					"value": "calls-recordings"
				},
				{
					"name": "Calls Sip",
					"value": "calls-sip"
				},
				{
					"name": "Calls Sip Inbound",
					"value": "calls-sip-inbound"
				},
				{
					"name": "Calls Sip Outbound",
					"value": "calls-sip-outbound"
				},
				{
					"name": "Calls Transfers",
					"value": "calls-transfers"
				},
				{
					"name": "Carrier Lookups",
					"value": "carrier-lookups"
				},
				{
					"name": "Conversations",
					"value": "conversations"
				},
				{
					"name": "Conversations Api Requests",
					"value": "conversations-api-requests"
				},
				{
					"name": "Conversations Conversation Events",
					"value": "conversations-conversation-events"
				},
				{
					"name": "Conversations Endpoint Connectivity",
					"value": "conversations-endpoint-connectivity"
				},
				{
					"name": "Conversations Events",
					"value": "conversations-events"
				},
				{
					"name": "Conversations Participant Events",
					"value": "conversations-participant-events"
				},
				{
					"name": "Conversations Participants",
					"value": "conversations-participants"
				},
				{
					"name": "Cps",
					"value": "cps"
				},
				{
					"name": "Flex Usage",
					"value": "flex-usage"
				},
				{
					"name": "Fraud Lookups",
					"value": "fraud-lookups"
				},
				{
					"name": "Group Rooms",
					"value": "group-rooms"
				},
				{
					"name": "Group Rooms Data Track",
					"value": "group-rooms-data-track"
				},
				{
					"name": "Group Rooms Encrypted Media Recorded",
					"value": "group-rooms-encrypted-media-recorded"
				},
				{
					"name": "Group Rooms Media Downloaded",
					"value": "group-rooms-media-downloaded"
				},
				{
					"name": "Group Rooms Media Recorded",
					"value": "group-rooms-media-recorded"
				},
				{
					"name": "Group Rooms Media Routed",
					"value": "group-rooms-media-routed"
				},
				{
					"name": "Group Rooms Media Stored",
					"value": "group-rooms-media-stored"
				},
				{
					"name": "Group Rooms Participant Minutes",
					"value": "group-rooms-participant-minutes"
				},
				{
					"name": "Group Rooms Recorded Minutes",
					"value": "group-rooms-recorded-minutes"
				},
				{
					"name": "Imp V 1 Usage",
					"value": "imp-v1-usage"
				},
				{
					"name": "Lookups",
					"value": "lookups"
				},
				{
					"name": "Marketplace",
					"value": "marketplace"
				},
				{
					"name": "Marketplace Algorithmia Named Entity Recognition",
					"value": "marketplace-algorithmia-named-entity-recognition"
				},
				{
					"name": "Marketplace Cadence Transcription",
					"value": "marketplace-cadence-transcription"
				},
				{
					"name": "Marketplace Cadence Translation",
					"value": "marketplace-cadence-translation"
				},
				{
					"name": "Marketplace Capio Speech To Text",
					"value": "marketplace-capio-speech-to-text"
				},
				{
					"name": "Marketplace Convriza Ababa",
					"value": "marketplace-convriza-ababa"
				},
				{
					"name": "Marketplace Deepgram Phrase Detector",
					"value": "marketplace-deepgram-phrase-detector"
				},
				{
					"name": "Marketplace Digital Segment Business Info",
					"value": "marketplace-digital-segment-business-info"
				},
				{
					"name": "Marketplace Facebook Offline Conversions",
					"value": "marketplace-facebook-offline-conversions"
				},
				{
					"name": "Marketplace Google Speech To Text",
					"value": "marketplace-google-speech-to-text"
				},
				{
					"name": "Marketplace Ibm Watson Message Insights",
					"value": "marketplace-ibm-watson-message-insights"
				},
				{
					"name": "Marketplace Ibm Watson Message Sentiment",
					"value": "marketplace-ibm-watson-message-sentiment"
				},
				{
					"name": "Marketplace Ibm Watson Recording Analysis",
					"value": "marketplace-ibm-watson-recording-analysis"
				},
				{
					"name": "Marketplace Ibm Watson Tone Analyzer",
					"value": "marketplace-ibm-watson-tone-analyzer"
				},
				{
					"name": "Marketplace Icehook Systems Scout",
					"value": "marketplace-icehook-systems-scout"
				},
				{
					"name": "Marketplace Infogroup Dataaxle Bizinfo",
					"value": "marketplace-infogroup-dataaxle-bizinfo"
				},
				{
					"name": "Marketplace Keen Io Contact Center Analytics",
					"value": "marketplace-keen-io-contact-center-analytics"
				},
				{
					"name": "Marketplace Marchex Cleancall",
					"value": "marketplace-marchex-cleancall"
				},
				{
					"name": "Marketplace Marchex Sentiment Analysis For Sms",
					"value": "marketplace-marchex-sentiment-analysis-for-sms"
				},
				{
					"name": "Marketplace Marketplace Nextcaller Social Id",
					"value": "marketplace-marketplace-nextcaller-social-id"
				},
				{
					"name": "Marketplace Mobile Commons Opt Out Classifier",
					"value": "marketplace-mobile-commons-opt-out-classifier"
				},
				{
					"name": "Marketplace Nexiwave Voicemail To Text",
					"value": "marketplace-nexiwave-voicemail-to-text"
				},
				{
					"name": "Marketplace Nextcaller Advanced Caller Identification",
					"value": "marketplace-nextcaller-advanced-caller-identification"
				},
				{
					"name": "Marketplace Nomorobo Spam Score",
					"value": "marketplace-nomorobo-spam-score"
				},
				{
					"name": "Marketplace Payfone Tcpa Compliance",
					"value": "marketplace-payfone-tcpa-compliance"
				},
				{
					"name": "Marketplace Remeeting Automatic Speech Recognition",
					"value": "marketplace-remeeting-automatic-speech-recognition"
				},
				{
					"name": "Marketplace Tcpa Defense Solutions Blacklist Feed",
					"value": "marketplace-tcpa-defense-solutions-blacklist-feed"
				},
				{
					"name": "Marketplace Telo Opencnam",
					"value": "marketplace-telo-opencnam"
				},
				{
					"name": "Marketplace Truecnam True Spam",
					"value": "marketplace-truecnam-true-spam"
				},
				{
					"name": "Marketplace Twilio Caller Name Lookup Us",
					"value": "marketplace-twilio-caller-name-lookup-us"
				},
				{
					"name": "Marketplace Twilio Carrier Information Lookup",
					"value": "marketplace-twilio-carrier-information-lookup"
				},
				{
					"name": "Marketplace Voicebase Pci",
					"value": "marketplace-voicebase-pci"
				},
				{
					"name": "Marketplace Voicebase Transcription",
					"value": "marketplace-voicebase-transcription"
				},
				{
					"name": "Marketplace Voicebase Transcription Custom Vocabulary",
					"value": "marketplace-voicebase-transcription-custom-vocabulary"
				},
				{
					"name": "Marketplace Whitepages Pro Caller Identification",
					"value": "marketplace-whitepages-pro-caller-identification"
				},
				{
					"name": "Marketplace Whitepages Pro Phone Intelligence",
					"value": "marketplace-whitepages-pro-phone-intelligence"
				},
				{
					"name": "Marketplace Whitepages Pro Phone Reputation",
					"value": "marketplace-whitepages-pro-phone-reputation"
				},
				{
					"name": "Marketplace Wolfarm Spoken Results",
					"value": "marketplace-wolfarm-spoken-results"
				},
				{
					"name": "Marketplace Wolfram Short Answer",
					"value": "marketplace-wolfram-short-answer"
				},
				{
					"name": "Marketplace Ytica Contact Center Reporting Analytics",
					"value": "marketplace-ytica-contact-center-reporting-analytics"
				},
				{
					"name": "Mediastorage",
					"value": "mediastorage"
				},
				{
					"name": "Mms",
					"value": "mms"
				},
				{
					"name": "Mms Inbound",
					"value": "mms-inbound"
				},
				{
					"name": "Mms Inbound Longcode",
					"value": "mms-inbound-longcode"
				},
				{
					"name": "Mms Inbound Shortcode",
					"value": "mms-inbound-shortcode"
				},
				{
					"name": "Mms Messages Carrierfees",
					"value": "mms-messages-carrierfees"
				},
				{
					"name": "Mms Outbound",
					"value": "mms-outbound"
				},
				{
					"name": "Mms Outbound Longcode",
					"value": "mms-outbound-longcode"
				},
				{
					"name": "Mms Outbound Shortcode",
					"value": "mms-outbound-shortcode"
				},
				{
					"name": "Monitor Reads",
					"value": "monitor-reads"
				},
				{
					"name": "Monitor Storage",
					"value": "monitor-storage"
				},
				{
					"name": "Monitor Writes",
					"value": "monitor-writes"
				},
				{
					"name": "Notify",
					"value": "notify"
				},
				{
					"name": "Notify Actions Attempts",
					"value": "notify-actions-attempts"
				},
				{
					"name": "Notify Channels",
					"value": "notify-channels"
				},
				{
					"name": "Number Format Lookups",
					"value": "number-format-lookups"
				},
				{
					"name": "Pchat",
					"value": "pchat"
				},
				{
					"name": "Pchat Users",
					"value": "pchat-users"
				},
				{
					"name": "Peer To Peer Rooms Participant Minutes",
					"value": "peer-to-peer-rooms-participant-minutes"
				},
				{
					"name": "Pfax",
					"value": "pfax"
				},
				{
					"name": "Pfax Minutes",
					"value": "pfax-minutes"
				},
				{
					"name": "Pfax Minutes Inbound",
					"value": "pfax-minutes-inbound"
				},
				{
					"name": "Pfax Minutes Outbound",
					"value": "pfax-minutes-outbound"
				},
				{
					"name": "Pfax Pages",
					"value": "pfax-pages"
				},
				{
					"name": "Phonenumbers",
					"value": "phonenumbers"
				},
				{
					"name": "Phonenumbers Cps",
					"value": "phonenumbers-cps"
				},
				{
					"name": "Phonenumbers Emergency",
					"value": "phonenumbers-emergency"
				},
				{
					"name": "Phonenumbers Local",
					"value": "phonenumbers-local"
				},
				{
					"name": "Phonenumbers Mobile",
					"value": "phonenumbers-mobile"
				},
				{
					"name": "Phonenumbers Setups",
					"value": "phonenumbers-setups"
				},
				{
					"name": "Phonenumbers Tollfree",
					"value": "phonenumbers-tollfree"
				},
				{
					"name": "Premiumsupport",
					"value": "premiumsupport"
				},
				{
					"name": "Proxy",
					"value": "proxy"
				},
				{
					"name": "Proxy Active Sessions",
					"value": "proxy-active-sessions"
				},
				{
					"name": "Pstnconnectivity",
					"value": "pstnconnectivity"
				},
				{
					"name": "Pv",
					"value": "pv"
				},
				{
					"name": "Pv Composition Media Downloaded",
					"value": "pv-composition-media-downloaded"
				},
				{
					"name": "Pv Composition Media Encrypted",
					"value": "pv-composition-media-encrypted"
				},
				{
					"name": "Pv Composition Media Stored",
					"value": "pv-composition-media-stored"
				},
				{
					"name": "Pv Composition Minutes",
					"value": "pv-composition-minutes"
				},
				{
					"name": "Pv Recording Compositions",
					"value": "pv-recording-compositions"
				},
				{
					"name": "Pv Room Participants",
					"value": "pv-room-participants"
				},
				{
					"name": "Pv Room Participants Au 1",
					"value": "pv-room-participants-au1"
				},
				{
					"name": "Pv Room Participants Br 1",
					"value": "pv-room-participants-br1"
				},
				{
					"name": "Pv Room Participants Ie 1",
					"value": "pv-room-participants-ie1"
				},
				{
					"name": "Pv Room Participants Jp 1",
					"value": "pv-room-participants-jp1"
				},
				{
					"name": "Pv Room Participants Sg 1",
					"value": "pv-room-participants-sg1"
				},
				{
					"name": "Pv Room Participants Us 1",
					"value": "pv-room-participants-us1"
				},
				{
					"name": "Pv Room Participants Us 2",
					"value": "pv-room-participants-us2"
				},
				{
					"name": "Pv Rooms",
					"value": "pv-rooms"
				},
				{
					"name": "Pv Sip Endpoint Registrations",
					"value": "pv-sip-endpoint-registrations"
				},
				{
					"name": "Recordings",
					"value": "recordings"
				},
				{
					"name": "Recordingstorage",
					"value": "recordingstorage"
				},
				{
					"name": "Rooms Group Bandwidth",
					"value": "rooms-group-bandwidth"
				},
				{
					"name": "Rooms Group Minutes",
					"value": "rooms-group-minutes"
				},
				{
					"name": "Rooms Peer To Peer Minutes",
					"value": "rooms-peer-to-peer-minutes"
				},
				{
					"name": "Shortcodes",
					"value": "shortcodes"
				},
				{
					"name": "Shortcodes Customerowned",
					"value": "shortcodes-customerowned"
				},
				{
					"name": "Shortcodes Mms Enablement",
					"value": "shortcodes-mms-enablement"
				},
				{
					"name": "Shortcodes Mps",
					"value": "shortcodes-mps"
				},
				{
					"name": "Shortcodes Random",
					"value": "shortcodes-random"
				},
				{
					"name": "Shortcodes Uk",
					"value": "shortcodes-uk"
				},
				{
					"name": "Shortcodes Vanity",
					"value": "shortcodes-vanity"
				},
				{
					"name": "Small Group Rooms",
					"value": "small-group-rooms"
				},
				{
					"name": "Small Group Rooms Data Track",
					"value": "small-group-rooms-data-track"
				},
				{
					"name": "Small Group Rooms Participant Minutes",
					"value": "small-group-rooms-participant-minutes"
				},
				{
					"name": "Sms",
					"value": "sms"
				},
				{
					"name": "Sms Inbound",
					"value": "sms-inbound"
				},
				{
					"name": "Sms Inbound Longcode",
					"value": "sms-inbound-longcode"
				},
				{
					"name": "Sms Inbound Shortcode",
					"value": "sms-inbound-shortcode"
				},
				{
					"name": "Sms Messages Carrierfees",
					"value": "sms-messages-carrierfees"
				},
				{
					"name": "Sms Messages Features",
					"value": "sms-messages-features"
				},
				{
					"name": "Sms Messages Features Senderid",
					"value": "sms-messages-features-senderid"
				},
				{
					"name": "Sms Outbound",
					"value": "sms-outbound"
				},
				{
					"name": "Sms Outbound Content Inspection",
					"value": "sms-outbound-content-inspection"
				},
				{
					"name": "Sms Outbound Longcode",
					"value": "sms-outbound-longcode"
				},
				{
					"name": "Sms Outbound Shortcode",
					"value": "sms-outbound-shortcode"
				},
				{
					"name": "Speech Recognition",
					"value": "speech-recognition"
				},
				{
					"name": "Studio Engagements",
					"value": "studio-engagements"
				},
				{
					"name": "Sync",
					"value": "sync"
				},
				{
					"name": "Sync Actions",
					"value": "sync-actions"
				},
				{
					"name": "Sync Endpoint Hours",
					"value": "sync-endpoint-hours"
				},
				{
					"name": "Sync Endpoint Hours Above Daily Cap",
					"value": "sync-endpoint-hours-above-daily-cap"
				},
				{
					"name": "Taskrouter Tasks",
					"value": "taskrouter-tasks"
				},
				{
					"name": "Totalprice",
					"value": "totalprice"
				},
				{
					"name": "Transcriptions",
					"value": "transcriptions"
				},
				{
					"name": "Trunking Cps",
					"value": "trunking-cps"
				},
				{
					"name": "Trunking Emergency Calls",
					"value": "trunking-emergency-calls"
				},
				{
					"name": "Trunking Origination",
					"value": "trunking-origination"
				},
				{
					"name": "Trunking Origination Local",
					"value": "trunking-origination-local"
				},
				{
					"name": "Trunking Origination Mobile",
					"value": "trunking-origination-mobile"
				},
				{
					"name": "Trunking Origination Tollfree",
					"value": "trunking-origination-tollfree"
				},
				{
					"name": "Trunking Recordings",
					"value": "trunking-recordings"
				},
				{
					"name": "Trunking Secure",
					"value": "trunking-secure"
				},
				{
					"name": "Trunking Termination",
					"value": "trunking-termination"
				},
				{
					"name": "Turnmegabytes",
					"value": "turnmegabytes"
				},
				{
					"name": "Turnmegabytes Australia",
					"value": "turnmegabytes-australia"
				},
				{
					"name": "Turnmegabytes Brasil",
					"value": "turnmegabytes-brasil"
				},
				{
					"name": "Turnmegabytes Germany",
					"value": "turnmegabytes-germany"
				},
				{
					"name": "Turnmegabytes India",
					"value": "turnmegabytes-india"
				},
				{
					"name": "Turnmegabytes Ireland",
					"value": "turnmegabytes-ireland"
				},
				{
					"name": "Turnmegabytes Japan",
					"value": "turnmegabytes-japan"
				},
				{
					"name": "Turnmegabytes Singapore",
					"value": "turnmegabytes-singapore"
				},
				{
					"name": "Turnmegabytes Useast",
					"value": "turnmegabytes-useast"
				},
				{
					"name": "Turnmegabytes Uswest",
					"value": "turnmegabytes-uswest"
				},
				{
					"name": "Twilio Interconnect",
					"value": "twilio-interconnect"
				},
				{
					"name": "Verify Push",
					"value": "verify-push"
				},
				{
					"name": "Verify Totp",
					"value": "verify-totp"
				},
				{
					"name": "Verify Whatsapp Conversations Business Initiated",
					"value": "verify-whatsapp-conversations-business-initiated"
				},
				{
					"name": "Video Recordings",
					"value": "video-recordings"
				},
				{
					"name": "Virtual Agent",
					"value": "virtual-agent"
				},
				{
					"name": "Voice Insights",
					"value": "voice-insights"
				},
				{
					"name": "Voice Insights Client Insights On Demand Minute",
					"value": "voice-insights-client-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Ptsn Insights On Demand Minute",
					"value": "voice-insights-ptsn-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Sip Interface Insights On Demand Minute",
					"value": "voice-insights-sip-interface-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Sip Trunking Insights On Demand Minute",
					"value": "voice-insights-sip-trunking-insights-on-demand-minute"
				},
				{
					"name": "Wireless",
					"value": "wireless"
				},
				{
					"name": "Wireless Orders",
					"value": "wireless-orders"
				},
				{
					"name": "Wireless Orders Artwork",
					"value": "wireless-orders-artwork"
				},
				{
					"name": "Wireless Orders Bulk",
					"value": "wireless-orders-bulk"
				},
				{
					"name": "Wireless Orders Esim",
					"value": "wireless-orders-esim"
				},
				{
					"name": "Wireless Orders Starter",
					"value": "wireless-orders-starter"
				},
				{
					"name": "Wireless Usage",
					"value": "wireless-usage"
				},
				{
					"name": "Wireless Usage Commands",
					"value": "wireless-usage-commands"
				},
				{
					"name": "Wireless Usage Commands Africa",
					"value": "wireless-usage-commands-africa"
				},
				{
					"name": "Wireless Usage Commands Asia",
					"value": "wireless-usage-commands-asia"
				},
				{
					"name": "Wireless Usage Commands Centralandsouthamerica",
					"value": "wireless-usage-commands-centralandsouthamerica"
				},
				{
					"name": "Wireless Usage Commands Europe",
					"value": "wireless-usage-commands-europe"
				},
				{
					"name": "Wireless Usage Commands Home",
					"value": "wireless-usage-commands-home"
				},
				{
					"name": "Wireless Usage Commands Northamerica",
					"value": "wireless-usage-commands-northamerica"
				},
				{
					"name": "Wireless Usage Commands Oceania",
					"value": "wireless-usage-commands-oceania"
				},
				{
					"name": "Wireless Usage Commands Roaming",
					"value": "wireless-usage-commands-roaming"
				},
				{
					"name": "Wireless Usage Data",
					"value": "wireless-usage-data"
				},
				{
					"name": "Wireless Usage Data Africa",
					"value": "wireless-usage-data-africa"
				},
				{
					"name": "Wireless Usage Data Asia",
					"value": "wireless-usage-data-asia"
				},
				{
					"name": "Wireless Usage Data Centralandsouthamerica",
					"value": "wireless-usage-data-centralandsouthamerica"
				},
				{
					"name": "Wireless Usage Data Custom Additionalmb",
					"value": "wireless-usage-data-custom-additionalmb"
				},
				{
					"name": "Wireless Usage Data Custom First 5 Mb",
					"value": "wireless-usage-data-custom-first5mb"
				},
				{
					"name": "Wireless Usage Data Domestic Roaming",
					"value": "wireless-usage-data-domestic-roaming"
				},
				{
					"name": "Wireless Usage Data Europe",
					"value": "wireless-usage-data-europe"
				},
				{
					"name": "Wireless Usage Data Individual Additionalgb",
					"value": "wireless-usage-data-individual-additionalgb"
				},
				{
					"name": "Wireless Usage Data Individual Firstgb",
					"value": "wireless-usage-data-individual-firstgb"
				},
				{
					"name": "Wireless Usage Data International Roaming Canada",
					"value": "wireless-usage-data-international-roaming-canada"
				},
				{
					"name": "Wireless Usage Data International Roaming India",
					"value": "wireless-usage-data-international-roaming-india"
				},
				{
					"name": "Wireless Usage Data International Roaming Mexico",
					"value": "wireless-usage-data-international-roaming-mexico"
				},
				{
					"name": "Wireless Usage Data Northamerica",
					"value": "wireless-usage-data-northamerica"
				},
				{
					"name": "Wireless Usage Data Oceania",
					"value": "wireless-usage-data-oceania"
				},
				{
					"name": "Wireless Usage Data Pooled",
					"value": "wireless-usage-data-pooled"
				},
				{
					"name": "Wireless Usage Data Pooled Downlink",
					"value": "wireless-usage-data-pooled-downlink"
				},
				{
					"name": "Wireless Usage Data Pooled Uplink",
					"value": "wireless-usage-data-pooled-uplink"
				},
				{
					"name": "Wireless Usage Mrc",
					"value": "wireless-usage-mrc"
				},
				{
					"name": "Wireless Usage Mrc Custom",
					"value": "wireless-usage-mrc-custom"
				},
				{
					"name": "Wireless Usage Mrc Individual",
					"value": "wireless-usage-mrc-individual"
				},
				{
					"name": "Wireless Usage Mrc Pooled",
					"value": "wireless-usage-mrc-pooled"
				},
				{
					"name": "Wireless Usage Mrc Suspended",
					"value": "wireless-usage-mrc-suspended"
				},
				{
					"name": "Wireless Usage Sms",
					"value": "wireless-usage-sms"
				},
				{
					"name": "Wireless Usage Voice",
					"value": "wireless-usage-voice"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Category",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Last Month"
					]
				}
			}
		},
		{
			"displayName": "Start Date",
			"name": "StartDate",
			"description": "Only include usage that has occurred on or after this date. Specify the date in GMT and format as `YYYY-MM-DD`. You can also specify offsets from the current date, such as: `-30days`, which will set the start date to be 30 days before the current date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StartDate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Last Month"
					]
				}
			}
		},
		{
			"displayName": "End Date",
			"name": "EndDate",
			"description": "Only include usage that occurred on or before this date. Specify the date in GMT and format as `YYYY-MM-DD`.  You can also specify offsets from the current date, such as: `+30days`, which will set the end date to 30 days from the current date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EndDate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Last Month"
					]
				}
			}
		},
		{
			"displayName": "Include Subaccounts",
			"name": "IncludeSubaccounts",
			"description": "Whether to include usage from the master account and all its subaccounts. Can be: `true` (the default) to include usage from the master account and all subaccounts or `false` to retrieve usage from only the specified account.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "IncludeSubaccounts",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Last Month"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Last Month"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Last Month"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Last Month"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Last Month"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Usage/Records/Monthly.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Monthly"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the UsageRecord resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Monthly"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "Category",
			"description": "The [usage category](https://www.twilio.com/docs/usage/api/usage-record#usage-categories) of the UsageRecord resources to read. Only UsageRecord resources in the specified category are retrieved.",
			"default": "a2p-registration-fees",
			"type": "options",
			"options": [
				{
					"name": "A 2 P Registration Fees",
					"value": "a2p-registration-fees"
				},
				{
					"name": "Agent Conference",
					"value": "agent-conference"
				},
				{
					"name": "Amazon Polly",
					"value": "amazon-polly"
				},
				{
					"name": "Answering Machine Detection",
					"value": "answering-machine-detection"
				},
				{
					"name": "Authy Authentications",
					"value": "authy-authentications"
				},
				{
					"name": "Authy Calls Outbound",
					"value": "authy-calls-outbound"
				},
				{
					"name": "Authy Monthly Fees",
					"value": "authy-monthly-fees"
				},
				{
					"name": "Authy Phone Intelligence",
					"value": "authy-phone-intelligence"
				},
				{
					"name": "Authy Phone Verifications",
					"value": "authy-phone-verifications"
				},
				{
					"name": "Authy Sms Outbound",
					"value": "authy-sms-outbound"
				},
				{
					"name": "Call Progess Events",
					"value": "call-progess-events"
				},
				{
					"name": "Calleridlookups",
					"value": "calleridlookups"
				},
				{
					"name": "Calls",
					"value": "calls"
				},
				{
					"name": "Calls Client",
					"value": "calls-client"
				},
				{
					"name": "Calls Globalconference",
					"value": "calls-globalconference"
				},
				{
					"name": "Calls Inbound",
					"value": "calls-inbound"
				},
				{
					"name": "Calls Inbound Local",
					"value": "calls-inbound-local"
				},
				{
					"name": "Calls Inbound Mobile",
					"value": "calls-inbound-mobile"
				},
				{
					"name": "Calls Inbound Tollfree",
					"value": "calls-inbound-tollfree"
				},
				{
					"name": "Calls Outbound",
					"value": "calls-outbound"
				},
				{
					"name": "Calls Pay Verb Transactions",
					"value": "calls-pay-verb-transactions"
				},
				{
					"name": "Calls Recordings",
					"value": "calls-recordings"
				},
				{
					"name": "Calls Sip",
					"value": "calls-sip"
				},
				{
					"name": "Calls Sip Inbound",
					"value": "calls-sip-inbound"
				},
				{
					"name": "Calls Sip Outbound",
					"value": "calls-sip-outbound"
				},
				{
					"name": "Calls Transfers",
					"value": "calls-transfers"
				},
				{
					"name": "Carrier Lookups",
					"value": "carrier-lookups"
				},
				{
					"name": "Conversations",
					"value": "conversations"
				},
				{
					"name": "Conversations Api Requests",
					"value": "conversations-api-requests"
				},
				{
					"name": "Conversations Conversation Events",
					"value": "conversations-conversation-events"
				},
				{
					"name": "Conversations Endpoint Connectivity",
					"value": "conversations-endpoint-connectivity"
				},
				{
					"name": "Conversations Events",
					"value": "conversations-events"
				},
				{
					"name": "Conversations Participant Events",
					"value": "conversations-participant-events"
				},
				{
					"name": "Conversations Participants",
					"value": "conversations-participants"
				},
				{
					"name": "Cps",
					"value": "cps"
				},
				{
					"name": "Flex Usage",
					"value": "flex-usage"
				},
				{
					"name": "Fraud Lookups",
					"value": "fraud-lookups"
				},
				{
					"name": "Group Rooms",
					"value": "group-rooms"
				},
				{
					"name": "Group Rooms Data Track",
					"value": "group-rooms-data-track"
				},
				{
					"name": "Group Rooms Encrypted Media Recorded",
					"value": "group-rooms-encrypted-media-recorded"
				},
				{
					"name": "Group Rooms Media Downloaded",
					"value": "group-rooms-media-downloaded"
				},
				{
					"name": "Group Rooms Media Recorded",
					"value": "group-rooms-media-recorded"
				},
				{
					"name": "Group Rooms Media Routed",
					"value": "group-rooms-media-routed"
				},
				{
					"name": "Group Rooms Media Stored",
					"value": "group-rooms-media-stored"
				},
				{
					"name": "Group Rooms Participant Minutes",
					"value": "group-rooms-participant-minutes"
				},
				{
					"name": "Group Rooms Recorded Minutes",
					"value": "group-rooms-recorded-minutes"
				},
				{
					"name": "Imp V 1 Usage",
					"value": "imp-v1-usage"
				},
				{
					"name": "Lookups",
					"value": "lookups"
				},
				{
					"name": "Marketplace",
					"value": "marketplace"
				},
				{
					"name": "Marketplace Algorithmia Named Entity Recognition",
					"value": "marketplace-algorithmia-named-entity-recognition"
				},
				{
					"name": "Marketplace Cadence Transcription",
					"value": "marketplace-cadence-transcription"
				},
				{
					"name": "Marketplace Cadence Translation",
					"value": "marketplace-cadence-translation"
				},
				{
					"name": "Marketplace Capio Speech To Text",
					"value": "marketplace-capio-speech-to-text"
				},
				{
					"name": "Marketplace Convriza Ababa",
					"value": "marketplace-convriza-ababa"
				},
				{
					"name": "Marketplace Deepgram Phrase Detector",
					"value": "marketplace-deepgram-phrase-detector"
				},
				{
					"name": "Marketplace Digital Segment Business Info",
					"value": "marketplace-digital-segment-business-info"
				},
				{
					"name": "Marketplace Facebook Offline Conversions",
					"value": "marketplace-facebook-offline-conversions"
				},
				{
					"name": "Marketplace Google Speech To Text",
					"value": "marketplace-google-speech-to-text"
				},
				{
					"name": "Marketplace Ibm Watson Message Insights",
					"value": "marketplace-ibm-watson-message-insights"
				},
				{
					"name": "Marketplace Ibm Watson Message Sentiment",
					"value": "marketplace-ibm-watson-message-sentiment"
				},
				{
					"name": "Marketplace Ibm Watson Recording Analysis",
					"value": "marketplace-ibm-watson-recording-analysis"
				},
				{
					"name": "Marketplace Ibm Watson Tone Analyzer",
					"value": "marketplace-ibm-watson-tone-analyzer"
				},
				{
					"name": "Marketplace Icehook Systems Scout",
					"value": "marketplace-icehook-systems-scout"
				},
				{
					"name": "Marketplace Infogroup Dataaxle Bizinfo",
					"value": "marketplace-infogroup-dataaxle-bizinfo"
				},
				{
					"name": "Marketplace Keen Io Contact Center Analytics",
					"value": "marketplace-keen-io-contact-center-analytics"
				},
				{
					"name": "Marketplace Marchex Cleancall",
					"value": "marketplace-marchex-cleancall"
				},
				{
					"name": "Marketplace Marchex Sentiment Analysis For Sms",
					"value": "marketplace-marchex-sentiment-analysis-for-sms"
				},
				{
					"name": "Marketplace Marketplace Nextcaller Social Id",
					"value": "marketplace-marketplace-nextcaller-social-id"
				},
				{
					"name": "Marketplace Mobile Commons Opt Out Classifier",
					"value": "marketplace-mobile-commons-opt-out-classifier"
				},
				{
					"name": "Marketplace Nexiwave Voicemail To Text",
					"value": "marketplace-nexiwave-voicemail-to-text"
				},
				{
					"name": "Marketplace Nextcaller Advanced Caller Identification",
					"value": "marketplace-nextcaller-advanced-caller-identification"
				},
				{
					"name": "Marketplace Nomorobo Spam Score",
					"value": "marketplace-nomorobo-spam-score"
				},
				{
					"name": "Marketplace Payfone Tcpa Compliance",
					"value": "marketplace-payfone-tcpa-compliance"
				},
				{
					"name": "Marketplace Remeeting Automatic Speech Recognition",
					"value": "marketplace-remeeting-automatic-speech-recognition"
				},
				{
					"name": "Marketplace Tcpa Defense Solutions Blacklist Feed",
					"value": "marketplace-tcpa-defense-solutions-blacklist-feed"
				},
				{
					"name": "Marketplace Telo Opencnam",
					"value": "marketplace-telo-opencnam"
				},
				{
					"name": "Marketplace Truecnam True Spam",
					"value": "marketplace-truecnam-true-spam"
				},
				{
					"name": "Marketplace Twilio Caller Name Lookup Us",
					"value": "marketplace-twilio-caller-name-lookup-us"
				},
				{
					"name": "Marketplace Twilio Carrier Information Lookup",
					"value": "marketplace-twilio-carrier-information-lookup"
				},
				{
					"name": "Marketplace Voicebase Pci",
					"value": "marketplace-voicebase-pci"
				},
				{
					"name": "Marketplace Voicebase Transcription",
					"value": "marketplace-voicebase-transcription"
				},
				{
					"name": "Marketplace Voicebase Transcription Custom Vocabulary",
					"value": "marketplace-voicebase-transcription-custom-vocabulary"
				},
				{
					"name": "Marketplace Whitepages Pro Caller Identification",
					"value": "marketplace-whitepages-pro-caller-identification"
				},
				{
					"name": "Marketplace Whitepages Pro Phone Intelligence",
					"value": "marketplace-whitepages-pro-phone-intelligence"
				},
				{
					"name": "Marketplace Whitepages Pro Phone Reputation",
					"value": "marketplace-whitepages-pro-phone-reputation"
				},
				{
					"name": "Marketplace Wolfarm Spoken Results",
					"value": "marketplace-wolfarm-spoken-results"
				},
				{
					"name": "Marketplace Wolfram Short Answer",
					"value": "marketplace-wolfram-short-answer"
				},
				{
					"name": "Marketplace Ytica Contact Center Reporting Analytics",
					"value": "marketplace-ytica-contact-center-reporting-analytics"
				},
				{
					"name": "Mediastorage",
					"value": "mediastorage"
				},
				{
					"name": "Mms",
					"value": "mms"
				},
				{
					"name": "Mms Inbound",
					"value": "mms-inbound"
				},
				{
					"name": "Mms Inbound Longcode",
					"value": "mms-inbound-longcode"
				},
				{
					"name": "Mms Inbound Shortcode",
					"value": "mms-inbound-shortcode"
				},
				{
					"name": "Mms Messages Carrierfees",
					"value": "mms-messages-carrierfees"
				},
				{
					"name": "Mms Outbound",
					"value": "mms-outbound"
				},
				{
					"name": "Mms Outbound Longcode",
					"value": "mms-outbound-longcode"
				},
				{
					"name": "Mms Outbound Shortcode",
					"value": "mms-outbound-shortcode"
				},
				{
					"name": "Monitor Reads",
					"value": "monitor-reads"
				},
				{
					"name": "Monitor Storage",
					"value": "monitor-storage"
				},
				{
					"name": "Monitor Writes",
					"value": "monitor-writes"
				},
				{
					"name": "Notify",
					"value": "notify"
				},
				{
					"name": "Notify Actions Attempts",
					"value": "notify-actions-attempts"
				},
				{
					"name": "Notify Channels",
					"value": "notify-channels"
				},
				{
					"name": "Number Format Lookups",
					"value": "number-format-lookups"
				},
				{
					"name": "Pchat",
					"value": "pchat"
				},
				{
					"name": "Pchat Users",
					"value": "pchat-users"
				},
				{
					"name": "Peer To Peer Rooms Participant Minutes",
					"value": "peer-to-peer-rooms-participant-minutes"
				},
				{
					"name": "Pfax",
					"value": "pfax"
				},
				{
					"name": "Pfax Minutes",
					"value": "pfax-minutes"
				},
				{
					"name": "Pfax Minutes Inbound",
					"value": "pfax-minutes-inbound"
				},
				{
					"name": "Pfax Minutes Outbound",
					"value": "pfax-minutes-outbound"
				},
				{
					"name": "Pfax Pages",
					"value": "pfax-pages"
				},
				{
					"name": "Phonenumbers",
					"value": "phonenumbers"
				},
				{
					"name": "Phonenumbers Cps",
					"value": "phonenumbers-cps"
				},
				{
					"name": "Phonenumbers Emergency",
					"value": "phonenumbers-emergency"
				},
				{
					"name": "Phonenumbers Local",
					"value": "phonenumbers-local"
				},
				{
					"name": "Phonenumbers Mobile",
					"value": "phonenumbers-mobile"
				},
				{
					"name": "Phonenumbers Setups",
					"value": "phonenumbers-setups"
				},
				{
					"name": "Phonenumbers Tollfree",
					"value": "phonenumbers-tollfree"
				},
				{
					"name": "Premiumsupport",
					"value": "premiumsupport"
				},
				{
					"name": "Proxy",
					"value": "proxy"
				},
				{
					"name": "Proxy Active Sessions",
					"value": "proxy-active-sessions"
				},
				{
					"name": "Pstnconnectivity",
					"value": "pstnconnectivity"
				},
				{
					"name": "Pv",
					"value": "pv"
				},
				{
					"name": "Pv Composition Media Downloaded",
					"value": "pv-composition-media-downloaded"
				},
				{
					"name": "Pv Composition Media Encrypted",
					"value": "pv-composition-media-encrypted"
				},
				{
					"name": "Pv Composition Media Stored",
					"value": "pv-composition-media-stored"
				},
				{
					"name": "Pv Composition Minutes",
					"value": "pv-composition-minutes"
				},
				{
					"name": "Pv Recording Compositions",
					"value": "pv-recording-compositions"
				},
				{
					"name": "Pv Room Participants",
					"value": "pv-room-participants"
				},
				{
					"name": "Pv Room Participants Au 1",
					"value": "pv-room-participants-au1"
				},
				{
					"name": "Pv Room Participants Br 1",
					"value": "pv-room-participants-br1"
				},
				{
					"name": "Pv Room Participants Ie 1",
					"value": "pv-room-participants-ie1"
				},
				{
					"name": "Pv Room Participants Jp 1",
					"value": "pv-room-participants-jp1"
				},
				{
					"name": "Pv Room Participants Sg 1",
					"value": "pv-room-participants-sg1"
				},
				{
					"name": "Pv Room Participants Us 1",
					"value": "pv-room-participants-us1"
				},
				{
					"name": "Pv Room Participants Us 2",
					"value": "pv-room-participants-us2"
				},
				{
					"name": "Pv Rooms",
					"value": "pv-rooms"
				},
				{
					"name": "Pv Sip Endpoint Registrations",
					"value": "pv-sip-endpoint-registrations"
				},
				{
					"name": "Recordings",
					"value": "recordings"
				},
				{
					"name": "Recordingstorage",
					"value": "recordingstorage"
				},
				{
					"name": "Rooms Group Bandwidth",
					"value": "rooms-group-bandwidth"
				},
				{
					"name": "Rooms Group Minutes",
					"value": "rooms-group-minutes"
				},
				{
					"name": "Rooms Peer To Peer Minutes",
					"value": "rooms-peer-to-peer-minutes"
				},
				{
					"name": "Shortcodes",
					"value": "shortcodes"
				},
				{
					"name": "Shortcodes Customerowned",
					"value": "shortcodes-customerowned"
				},
				{
					"name": "Shortcodes Mms Enablement",
					"value": "shortcodes-mms-enablement"
				},
				{
					"name": "Shortcodes Mps",
					"value": "shortcodes-mps"
				},
				{
					"name": "Shortcodes Random",
					"value": "shortcodes-random"
				},
				{
					"name": "Shortcodes Uk",
					"value": "shortcodes-uk"
				},
				{
					"name": "Shortcodes Vanity",
					"value": "shortcodes-vanity"
				},
				{
					"name": "Small Group Rooms",
					"value": "small-group-rooms"
				},
				{
					"name": "Small Group Rooms Data Track",
					"value": "small-group-rooms-data-track"
				},
				{
					"name": "Small Group Rooms Participant Minutes",
					"value": "small-group-rooms-participant-minutes"
				},
				{
					"name": "Sms",
					"value": "sms"
				},
				{
					"name": "Sms Inbound",
					"value": "sms-inbound"
				},
				{
					"name": "Sms Inbound Longcode",
					"value": "sms-inbound-longcode"
				},
				{
					"name": "Sms Inbound Shortcode",
					"value": "sms-inbound-shortcode"
				},
				{
					"name": "Sms Messages Carrierfees",
					"value": "sms-messages-carrierfees"
				},
				{
					"name": "Sms Messages Features",
					"value": "sms-messages-features"
				},
				{
					"name": "Sms Messages Features Senderid",
					"value": "sms-messages-features-senderid"
				},
				{
					"name": "Sms Outbound",
					"value": "sms-outbound"
				},
				{
					"name": "Sms Outbound Content Inspection",
					"value": "sms-outbound-content-inspection"
				},
				{
					"name": "Sms Outbound Longcode",
					"value": "sms-outbound-longcode"
				},
				{
					"name": "Sms Outbound Shortcode",
					"value": "sms-outbound-shortcode"
				},
				{
					"name": "Speech Recognition",
					"value": "speech-recognition"
				},
				{
					"name": "Studio Engagements",
					"value": "studio-engagements"
				},
				{
					"name": "Sync",
					"value": "sync"
				},
				{
					"name": "Sync Actions",
					"value": "sync-actions"
				},
				{
					"name": "Sync Endpoint Hours",
					"value": "sync-endpoint-hours"
				},
				{
					"name": "Sync Endpoint Hours Above Daily Cap",
					"value": "sync-endpoint-hours-above-daily-cap"
				},
				{
					"name": "Taskrouter Tasks",
					"value": "taskrouter-tasks"
				},
				{
					"name": "Totalprice",
					"value": "totalprice"
				},
				{
					"name": "Transcriptions",
					"value": "transcriptions"
				},
				{
					"name": "Trunking Cps",
					"value": "trunking-cps"
				},
				{
					"name": "Trunking Emergency Calls",
					"value": "trunking-emergency-calls"
				},
				{
					"name": "Trunking Origination",
					"value": "trunking-origination"
				},
				{
					"name": "Trunking Origination Local",
					"value": "trunking-origination-local"
				},
				{
					"name": "Trunking Origination Mobile",
					"value": "trunking-origination-mobile"
				},
				{
					"name": "Trunking Origination Tollfree",
					"value": "trunking-origination-tollfree"
				},
				{
					"name": "Trunking Recordings",
					"value": "trunking-recordings"
				},
				{
					"name": "Trunking Secure",
					"value": "trunking-secure"
				},
				{
					"name": "Trunking Termination",
					"value": "trunking-termination"
				},
				{
					"name": "Turnmegabytes",
					"value": "turnmegabytes"
				},
				{
					"name": "Turnmegabytes Australia",
					"value": "turnmegabytes-australia"
				},
				{
					"name": "Turnmegabytes Brasil",
					"value": "turnmegabytes-brasil"
				},
				{
					"name": "Turnmegabytes Germany",
					"value": "turnmegabytes-germany"
				},
				{
					"name": "Turnmegabytes India",
					"value": "turnmegabytes-india"
				},
				{
					"name": "Turnmegabytes Ireland",
					"value": "turnmegabytes-ireland"
				},
				{
					"name": "Turnmegabytes Japan",
					"value": "turnmegabytes-japan"
				},
				{
					"name": "Turnmegabytes Singapore",
					"value": "turnmegabytes-singapore"
				},
				{
					"name": "Turnmegabytes Useast",
					"value": "turnmegabytes-useast"
				},
				{
					"name": "Turnmegabytes Uswest",
					"value": "turnmegabytes-uswest"
				},
				{
					"name": "Twilio Interconnect",
					"value": "twilio-interconnect"
				},
				{
					"name": "Verify Push",
					"value": "verify-push"
				},
				{
					"name": "Verify Totp",
					"value": "verify-totp"
				},
				{
					"name": "Verify Whatsapp Conversations Business Initiated",
					"value": "verify-whatsapp-conversations-business-initiated"
				},
				{
					"name": "Video Recordings",
					"value": "video-recordings"
				},
				{
					"name": "Virtual Agent",
					"value": "virtual-agent"
				},
				{
					"name": "Voice Insights",
					"value": "voice-insights"
				},
				{
					"name": "Voice Insights Client Insights On Demand Minute",
					"value": "voice-insights-client-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Ptsn Insights On Demand Minute",
					"value": "voice-insights-ptsn-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Sip Interface Insights On Demand Minute",
					"value": "voice-insights-sip-interface-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Sip Trunking Insights On Demand Minute",
					"value": "voice-insights-sip-trunking-insights-on-demand-minute"
				},
				{
					"name": "Wireless",
					"value": "wireless"
				},
				{
					"name": "Wireless Orders",
					"value": "wireless-orders"
				},
				{
					"name": "Wireless Orders Artwork",
					"value": "wireless-orders-artwork"
				},
				{
					"name": "Wireless Orders Bulk",
					"value": "wireless-orders-bulk"
				},
				{
					"name": "Wireless Orders Esim",
					"value": "wireless-orders-esim"
				},
				{
					"name": "Wireless Orders Starter",
					"value": "wireless-orders-starter"
				},
				{
					"name": "Wireless Usage",
					"value": "wireless-usage"
				},
				{
					"name": "Wireless Usage Commands",
					"value": "wireless-usage-commands"
				},
				{
					"name": "Wireless Usage Commands Africa",
					"value": "wireless-usage-commands-africa"
				},
				{
					"name": "Wireless Usage Commands Asia",
					"value": "wireless-usage-commands-asia"
				},
				{
					"name": "Wireless Usage Commands Centralandsouthamerica",
					"value": "wireless-usage-commands-centralandsouthamerica"
				},
				{
					"name": "Wireless Usage Commands Europe",
					"value": "wireless-usage-commands-europe"
				},
				{
					"name": "Wireless Usage Commands Home",
					"value": "wireless-usage-commands-home"
				},
				{
					"name": "Wireless Usage Commands Northamerica",
					"value": "wireless-usage-commands-northamerica"
				},
				{
					"name": "Wireless Usage Commands Oceania",
					"value": "wireless-usage-commands-oceania"
				},
				{
					"name": "Wireless Usage Commands Roaming",
					"value": "wireless-usage-commands-roaming"
				},
				{
					"name": "Wireless Usage Data",
					"value": "wireless-usage-data"
				},
				{
					"name": "Wireless Usage Data Africa",
					"value": "wireless-usage-data-africa"
				},
				{
					"name": "Wireless Usage Data Asia",
					"value": "wireless-usage-data-asia"
				},
				{
					"name": "Wireless Usage Data Centralandsouthamerica",
					"value": "wireless-usage-data-centralandsouthamerica"
				},
				{
					"name": "Wireless Usage Data Custom Additionalmb",
					"value": "wireless-usage-data-custom-additionalmb"
				},
				{
					"name": "Wireless Usage Data Custom First 5 Mb",
					"value": "wireless-usage-data-custom-first5mb"
				},
				{
					"name": "Wireless Usage Data Domestic Roaming",
					"value": "wireless-usage-data-domestic-roaming"
				},
				{
					"name": "Wireless Usage Data Europe",
					"value": "wireless-usage-data-europe"
				},
				{
					"name": "Wireless Usage Data Individual Additionalgb",
					"value": "wireless-usage-data-individual-additionalgb"
				},
				{
					"name": "Wireless Usage Data Individual Firstgb",
					"value": "wireless-usage-data-individual-firstgb"
				},
				{
					"name": "Wireless Usage Data International Roaming Canada",
					"value": "wireless-usage-data-international-roaming-canada"
				},
				{
					"name": "Wireless Usage Data International Roaming India",
					"value": "wireless-usage-data-international-roaming-india"
				},
				{
					"name": "Wireless Usage Data International Roaming Mexico",
					"value": "wireless-usage-data-international-roaming-mexico"
				},
				{
					"name": "Wireless Usage Data Northamerica",
					"value": "wireless-usage-data-northamerica"
				},
				{
					"name": "Wireless Usage Data Oceania",
					"value": "wireless-usage-data-oceania"
				},
				{
					"name": "Wireless Usage Data Pooled",
					"value": "wireless-usage-data-pooled"
				},
				{
					"name": "Wireless Usage Data Pooled Downlink",
					"value": "wireless-usage-data-pooled-downlink"
				},
				{
					"name": "Wireless Usage Data Pooled Uplink",
					"value": "wireless-usage-data-pooled-uplink"
				},
				{
					"name": "Wireless Usage Mrc",
					"value": "wireless-usage-mrc"
				},
				{
					"name": "Wireless Usage Mrc Custom",
					"value": "wireless-usage-mrc-custom"
				},
				{
					"name": "Wireless Usage Mrc Individual",
					"value": "wireless-usage-mrc-individual"
				},
				{
					"name": "Wireless Usage Mrc Pooled",
					"value": "wireless-usage-mrc-pooled"
				},
				{
					"name": "Wireless Usage Mrc Suspended",
					"value": "wireless-usage-mrc-suspended"
				},
				{
					"name": "Wireless Usage Sms",
					"value": "wireless-usage-sms"
				},
				{
					"name": "Wireless Usage Voice",
					"value": "wireless-usage-voice"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Category",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Monthly"
					]
				}
			}
		},
		{
			"displayName": "Start Date",
			"name": "StartDate",
			"description": "Only include usage that has occurred on or after this date. Specify the date in GMT and format as `YYYY-MM-DD`. You can also specify offsets from the current date, such as: `-30days`, which will set the start date to be 30 days before the current date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StartDate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Monthly"
					]
				}
			}
		},
		{
			"displayName": "End Date",
			"name": "EndDate",
			"description": "Only include usage that occurred on or before this date. Specify the date in GMT and format as `YYYY-MM-DD`.  You can also specify offsets from the current date, such as: `+30days`, which will set the end date to 30 days from the current date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EndDate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Monthly"
					]
				}
			}
		},
		{
			"displayName": "Include Subaccounts",
			"name": "IncludeSubaccounts",
			"description": "Whether to include usage from the master account and all its subaccounts. Can be: `true` (the default) to include usage from the master account and all subaccounts or `false` to retrieve usage from only the specified account.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "IncludeSubaccounts",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Monthly"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Monthly"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Monthly"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Monthly"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Monthly"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Usage/Records/ThisMonth.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record This Month"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the UsageRecord resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record This Month"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "Category",
			"description": "The [usage category](https://www.twilio.com/docs/usage/api/usage-record#usage-categories) of the UsageRecord resources to read. Only UsageRecord resources in the specified category are retrieved.",
			"default": "a2p-registration-fees",
			"type": "options",
			"options": [
				{
					"name": "A 2 P Registration Fees",
					"value": "a2p-registration-fees"
				},
				{
					"name": "Agent Conference",
					"value": "agent-conference"
				},
				{
					"name": "Amazon Polly",
					"value": "amazon-polly"
				},
				{
					"name": "Answering Machine Detection",
					"value": "answering-machine-detection"
				},
				{
					"name": "Authy Authentications",
					"value": "authy-authentications"
				},
				{
					"name": "Authy Calls Outbound",
					"value": "authy-calls-outbound"
				},
				{
					"name": "Authy Monthly Fees",
					"value": "authy-monthly-fees"
				},
				{
					"name": "Authy Phone Intelligence",
					"value": "authy-phone-intelligence"
				},
				{
					"name": "Authy Phone Verifications",
					"value": "authy-phone-verifications"
				},
				{
					"name": "Authy Sms Outbound",
					"value": "authy-sms-outbound"
				},
				{
					"name": "Call Progess Events",
					"value": "call-progess-events"
				},
				{
					"name": "Calleridlookups",
					"value": "calleridlookups"
				},
				{
					"name": "Calls",
					"value": "calls"
				},
				{
					"name": "Calls Client",
					"value": "calls-client"
				},
				{
					"name": "Calls Globalconference",
					"value": "calls-globalconference"
				},
				{
					"name": "Calls Inbound",
					"value": "calls-inbound"
				},
				{
					"name": "Calls Inbound Local",
					"value": "calls-inbound-local"
				},
				{
					"name": "Calls Inbound Mobile",
					"value": "calls-inbound-mobile"
				},
				{
					"name": "Calls Inbound Tollfree",
					"value": "calls-inbound-tollfree"
				},
				{
					"name": "Calls Outbound",
					"value": "calls-outbound"
				},
				{
					"name": "Calls Pay Verb Transactions",
					"value": "calls-pay-verb-transactions"
				},
				{
					"name": "Calls Recordings",
					"value": "calls-recordings"
				},
				{
					"name": "Calls Sip",
					"value": "calls-sip"
				},
				{
					"name": "Calls Sip Inbound",
					"value": "calls-sip-inbound"
				},
				{
					"name": "Calls Sip Outbound",
					"value": "calls-sip-outbound"
				},
				{
					"name": "Calls Transfers",
					"value": "calls-transfers"
				},
				{
					"name": "Carrier Lookups",
					"value": "carrier-lookups"
				},
				{
					"name": "Conversations",
					"value": "conversations"
				},
				{
					"name": "Conversations Api Requests",
					"value": "conversations-api-requests"
				},
				{
					"name": "Conversations Conversation Events",
					"value": "conversations-conversation-events"
				},
				{
					"name": "Conversations Endpoint Connectivity",
					"value": "conversations-endpoint-connectivity"
				},
				{
					"name": "Conversations Events",
					"value": "conversations-events"
				},
				{
					"name": "Conversations Participant Events",
					"value": "conversations-participant-events"
				},
				{
					"name": "Conversations Participants",
					"value": "conversations-participants"
				},
				{
					"name": "Cps",
					"value": "cps"
				},
				{
					"name": "Flex Usage",
					"value": "flex-usage"
				},
				{
					"name": "Fraud Lookups",
					"value": "fraud-lookups"
				},
				{
					"name": "Group Rooms",
					"value": "group-rooms"
				},
				{
					"name": "Group Rooms Data Track",
					"value": "group-rooms-data-track"
				},
				{
					"name": "Group Rooms Encrypted Media Recorded",
					"value": "group-rooms-encrypted-media-recorded"
				},
				{
					"name": "Group Rooms Media Downloaded",
					"value": "group-rooms-media-downloaded"
				},
				{
					"name": "Group Rooms Media Recorded",
					"value": "group-rooms-media-recorded"
				},
				{
					"name": "Group Rooms Media Routed",
					"value": "group-rooms-media-routed"
				},
				{
					"name": "Group Rooms Media Stored",
					"value": "group-rooms-media-stored"
				},
				{
					"name": "Group Rooms Participant Minutes",
					"value": "group-rooms-participant-minutes"
				},
				{
					"name": "Group Rooms Recorded Minutes",
					"value": "group-rooms-recorded-minutes"
				},
				{
					"name": "Imp V 1 Usage",
					"value": "imp-v1-usage"
				},
				{
					"name": "Lookups",
					"value": "lookups"
				},
				{
					"name": "Marketplace",
					"value": "marketplace"
				},
				{
					"name": "Marketplace Algorithmia Named Entity Recognition",
					"value": "marketplace-algorithmia-named-entity-recognition"
				},
				{
					"name": "Marketplace Cadence Transcription",
					"value": "marketplace-cadence-transcription"
				},
				{
					"name": "Marketplace Cadence Translation",
					"value": "marketplace-cadence-translation"
				},
				{
					"name": "Marketplace Capio Speech To Text",
					"value": "marketplace-capio-speech-to-text"
				},
				{
					"name": "Marketplace Convriza Ababa",
					"value": "marketplace-convriza-ababa"
				},
				{
					"name": "Marketplace Deepgram Phrase Detector",
					"value": "marketplace-deepgram-phrase-detector"
				},
				{
					"name": "Marketplace Digital Segment Business Info",
					"value": "marketplace-digital-segment-business-info"
				},
				{
					"name": "Marketplace Facebook Offline Conversions",
					"value": "marketplace-facebook-offline-conversions"
				},
				{
					"name": "Marketplace Google Speech To Text",
					"value": "marketplace-google-speech-to-text"
				},
				{
					"name": "Marketplace Ibm Watson Message Insights",
					"value": "marketplace-ibm-watson-message-insights"
				},
				{
					"name": "Marketplace Ibm Watson Message Sentiment",
					"value": "marketplace-ibm-watson-message-sentiment"
				},
				{
					"name": "Marketplace Ibm Watson Recording Analysis",
					"value": "marketplace-ibm-watson-recording-analysis"
				},
				{
					"name": "Marketplace Ibm Watson Tone Analyzer",
					"value": "marketplace-ibm-watson-tone-analyzer"
				},
				{
					"name": "Marketplace Icehook Systems Scout",
					"value": "marketplace-icehook-systems-scout"
				},
				{
					"name": "Marketplace Infogroup Dataaxle Bizinfo",
					"value": "marketplace-infogroup-dataaxle-bizinfo"
				},
				{
					"name": "Marketplace Keen Io Contact Center Analytics",
					"value": "marketplace-keen-io-contact-center-analytics"
				},
				{
					"name": "Marketplace Marchex Cleancall",
					"value": "marketplace-marchex-cleancall"
				},
				{
					"name": "Marketplace Marchex Sentiment Analysis For Sms",
					"value": "marketplace-marchex-sentiment-analysis-for-sms"
				},
				{
					"name": "Marketplace Marketplace Nextcaller Social Id",
					"value": "marketplace-marketplace-nextcaller-social-id"
				},
				{
					"name": "Marketplace Mobile Commons Opt Out Classifier",
					"value": "marketplace-mobile-commons-opt-out-classifier"
				},
				{
					"name": "Marketplace Nexiwave Voicemail To Text",
					"value": "marketplace-nexiwave-voicemail-to-text"
				},
				{
					"name": "Marketplace Nextcaller Advanced Caller Identification",
					"value": "marketplace-nextcaller-advanced-caller-identification"
				},
				{
					"name": "Marketplace Nomorobo Spam Score",
					"value": "marketplace-nomorobo-spam-score"
				},
				{
					"name": "Marketplace Payfone Tcpa Compliance",
					"value": "marketplace-payfone-tcpa-compliance"
				},
				{
					"name": "Marketplace Remeeting Automatic Speech Recognition",
					"value": "marketplace-remeeting-automatic-speech-recognition"
				},
				{
					"name": "Marketplace Tcpa Defense Solutions Blacklist Feed",
					"value": "marketplace-tcpa-defense-solutions-blacklist-feed"
				},
				{
					"name": "Marketplace Telo Opencnam",
					"value": "marketplace-telo-opencnam"
				},
				{
					"name": "Marketplace Truecnam True Spam",
					"value": "marketplace-truecnam-true-spam"
				},
				{
					"name": "Marketplace Twilio Caller Name Lookup Us",
					"value": "marketplace-twilio-caller-name-lookup-us"
				},
				{
					"name": "Marketplace Twilio Carrier Information Lookup",
					"value": "marketplace-twilio-carrier-information-lookup"
				},
				{
					"name": "Marketplace Voicebase Pci",
					"value": "marketplace-voicebase-pci"
				},
				{
					"name": "Marketplace Voicebase Transcription",
					"value": "marketplace-voicebase-transcription"
				},
				{
					"name": "Marketplace Voicebase Transcription Custom Vocabulary",
					"value": "marketplace-voicebase-transcription-custom-vocabulary"
				},
				{
					"name": "Marketplace Whitepages Pro Caller Identification",
					"value": "marketplace-whitepages-pro-caller-identification"
				},
				{
					"name": "Marketplace Whitepages Pro Phone Intelligence",
					"value": "marketplace-whitepages-pro-phone-intelligence"
				},
				{
					"name": "Marketplace Whitepages Pro Phone Reputation",
					"value": "marketplace-whitepages-pro-phone-reputation"
				},
				{
					"name": "Marketplace Wolfarm Spoken Results",
					"value": "marketplace-wolfarm-spoken-results"
				},
				{
					"name": "Marketplace Wolfram Short Answer",
					"value": "marketplace-wolfram-short-answer"
				},
				{
					"name": "Marketplace Ytica Contact Center Reporting Analytics",
					"value": "marketplace-ytica-contact-center-reporting-analytics"
				},
				{
					"name": "Mediastorage",
					"value": "mediastorage"
				},
				{
					"name": "Mms",
					"value": "mms"
				},
				{
					"name": "Mms Inbound",
					"value": "mms-inbound"
				},
				{
					"name": "Mms Inbound Longcode",
					"value": "mms-inbound-longcode"
				},
				{
					"name": "Mms Inbound Shortcode",
					"value": "mms-inbound-shortcode"
				},
				{
					"name": "Mms Messages Carrierfees",
					"value": "mms-messages-carrierfees"
				},
				{
					"name": "Mms Outbound",
					"value": "mms-outbound"
				},
				{
					"name": "Mms Outbound Longcode",
					"value": "mms-outbound-longcode"
				},
				{
					"name": "Mms Outbound Shortcode",
					"value": "mms-outbound-shortcode"
				},
				{
					"name": "Monitor Reads",
					"value": "monitor-reads"
				},
				{
					"name": "Monitor Storage",
					"value": "monitor-storage"
				},
				{
					"name": "Monitor Writes",
					"value": "monitor-writes"
				},
				{
					"name": "Notify",
					"value": "notify"
				},
				{
					"name": "Notify Actions Attempts",
					"value": "notify-actions-attempts"
				},
				{
					"name": "Notify Channels",
					"value": "notify-channels"
				},
				{
					"name": "Number Format Lookups",
					"value": "number-format-lookups"
				},
				{
					"name": "Pchat",
					"value": "pchat"
				},
				{
					"name": "Pchat Users",
					"value": "pchat-users"
				},
				{
					"name": "Peer To Peer Rooms Participant Minutes",
					"value": "peer-to-peer-rooms-participant-minutes"
				},
				{
					"name": "Pfax",
					"value": "pfax"
				},
				{
					"name": "Pfax Minutes",
					"value": "pfax-minutes"
				},
				{
					"name": "Pfax Minutes Inbound",
					"value": "pfax-minutes-inbound"
				},
				{
					"name": "Pfax Minutes Outbound",
					"value": "pfax-minutes-outbound"
				},
				{
					"name": "Pfax Pages",
					"value": "pfax-pages"
				},
				{
					"name": "Phonenumbers",
					"value": "phonenumbers"
				},
				{
					"name": "Phonenumbers Cps",
					"value": "phonenumbers-cps"
				},
				{
					"name": "Phonenumbers Emergency",
					"value": "phonenumbers-emergency"
				},
				{
					"name": "Phonenumbers Local",
					"value": "phonenumbers-local"
				},
				{
					"name": "Phonenumbers Mobile",
					"value": "phonenumbers-mobile"
				},
				{
					"name": "Phonenumbers Setups",
					"value": "phonenumbers-setups"
				},
				{
					"name": "Phonenumbers Tollfree",
					"value": "phonenumbers-tollfree"
				},
				{
					"name": "Premiumsupport",
					"value": "premiumsupport"
				},
				{
					"name": "Proxy",
					"value": "proxy"
				},
				{
					"name": "Proxy Active Sessions",
					"value": "proxy-active-sessions"
				},
				{
					"name": "Pstnconnectivity",
					"value": "pstnconnectivity"
				},
				{
					"name": "Pv",
					"value": "pv"
				},
				{
					"name": "Pv Composition Media Downloaded",
					"value": "pv-composition-media-downloaded"
				},
				{
					"name": "Pv Composition Media Encrypted",
					"value": "pv-composition-media-encrypted"
				},
				{
					"name": "Pv Composition Media Stored",
					"value": "pv-composition-media-stored"
				},
				{
					"name": "Pv Composition Minutes",
					"value": "pv-composition-minutes"
				},
				{
					"name": "Pv Recording Compositions",
					"value": "pv-recording-compositions"
				},
				{
					"name": "Pv Room Participants",
					"value": "pv-room-participants"
				},
				{
					"name": "Pv Room Participants Au 1",
					"value": "pv-room-participants-au1"
				},
				{
					"name": "Pv Room Participants Br 1",
					"value": "pv-room-participants-br1"
				},
				{
					"name": "Pv Room Participants Ie 1",
					"value": "pv-room-participants-ie1"
				},
				{
					"name": "Pv Room Participants Jp 1",
					"value": "pv-room-participants-jp1"
				},
				{
					"name": "Pv Room Participants Sg 1",
					"value": "pv-room-participants-sg1"
				},
				{
					"name": "Pv Room Participants Us 1",
					"value": "pv-room-participants-us1"
				},
				{
					"name": "Pv Room Participants Us 2",
					"value": "pv-room-participants-us2"
				},
				{
					"name": "Pv Rooms",
					"value": "pv-rooms"
				},
				{
					"name": "Pv Sip Endpoint Registrations",
					"value": "pv-sip-endpoint-registrations"
				},
				{
					"name": "Recordings",
					"value": "recordings"
				},
				{
					"name": "Recordingstorage",
					"value": "recordingstorage"
				},
				{
					"name": "Rooms Group Bandwidth",
					"value": "rooms-group-bandwidth"
				},
				{
					"name": "Rooms Group Minutes",
					"value": "rooms-group-minutes"
				},
				{
					"name": "Rooms Peer To Peer Minutes",
					"value": "rooms-peer-to-peer-minutes"
				},
				{
					"name": "Shortcodes",
					"value": "shortcodes"
				},
				{
					"name": "Shortcodes Customerowned",
					"value": "shortcodes-customerowned"
				},
				{
					"name": "Shortcodes Mms Enablement",
					"value": "shortcodes-mms-enablement"
				},
				{
					"name": "Shortcodes Mps",
					"value": "shortcodes-mps"
				},
				{
					"name": "Shortcodes Random",
					"value": "shortcodes-random"
				},
				{
					"name": "Shortcodes Uk",
					"value": "shortcodes-uk"
				},
				{
					"name": "Shortcodes Vanity",
					"value": "shortcodes-vanity"
				},
				{
					"name": "Small Group Rooms",
					"value": "small-group-rooms"
				},
				{
					"name": "Small Group Rooms Data Track",
					"value": "small-group-rooms-data-track"
				},
				{
					"name": "Small Group Rooms Participant Minutes",
					"value": "small-group-rooms-participant-minutes"
				},
				{
					"name": "Sms",
					"value": "sms"
				},
				{
					"name": "Sms Inbound",
					"value": "sms-inbound"
				},
				{
					"name": "Sms Inbound Longcode",
					"value": "sms-inbound-longcode"
				},
				{
					"name": "Sms Inbound Shortcode",
					"value": "sms-inbound-shortcode"
				},
				{
					"name": "Sms Messages Carrierfees",
					"value": "sms-messages-carrierfees"
				},
				{
					"name": "Sms Messages Features",
					"value": "sms-messages-features"
				},
				{
					"name": "Sms Messages Features Senderid",
					"value": "sms-messages-features-senderid"
				},
				{
					"name": "Sms Outbound",
					"value": "sms-outbound"
				},
				{
					"name": "Sms Outbound Content Inspection",
					"value": "sms-outbound-content-inspection"
				},
				{
					"name": "Sms Outbound Longcode",
					"value": "sms-outbound-longcode"
				},
				{
					"name": "Sms Outbound Shortcode",
					"value": "sms-outbound-shortcode"
				},
				{
					"name": "Speech Recognition",
					"value": "speech-recognition"
				},
				{
					"name": "Studio Engagements",
					"value": "studio-engagements"
				},
				{
					"name": "Sync",
					"value": "sync"
				},
				{
					"name": "Sync Actions",
					"value": "sync-actions"
				},
				{
					"name": "Sync Endpoint Hours",
					"value": "sync-endpoint-hours"
				},
				{
					"name": "Sync Endpoint Hours Above Daily Cap",
					"value": "sync-endpoint-hours-above-daily-cap"
				},
				{
					"name": "Taskrouter Tasks",
					"value": "taskrouter-tasks"
				},
				{
					"name": "Totalprice",
					"value": "totalprice"
				},
				{
					"name": "Transcriptions",
					"value": "transcriptions"
				},
				{
					"name": "Trunking Cps",
					"value": "trunking-cps"
				},
				{
					"name": "Trunking Emergency Calls",
					"value": "trunking-emergency-calls"
				},
				{
					"name": "Trunking Origination",
					"value": "trunking-origination"
				},
				{
					"name": "Trunking Origination Local",
					"value": "trunking-origination-local"
				},
				{
					"name": "Trunking Origination Mobile",
					"value": "trunking-origination-mobile"
				},
				{
					"name": "Trunking Origination Tollfree",
					"value": "trunking-origination-tollfree"
				},
				{
					"name": "Trunking Recordings",
					"value": "trunking-recordings"
				},
				{
					"name": "Trunking Secure",
					"value": "trunking-secure"
				},
				{
					"name": "Trunking Termination",
					"value": "trunking-termination"
				},
				{
					"name": "Turnmegabytes",
					"value": "turnmegabytes"
				},
				{
					"name": "Turnmegabytes Australia",
					"value": "turnmegabytes-australia"
				},
				{
					"name": "Turnmegabytes Brasil",
					"value": "turnmegabytes-brasil"
				},
				{
					"name": "Turnmegabytes Germany",
					"value": "turnmegabytes-germany"
				},
				{
					"name": "Turnmegabytes India",
					"value": "turnmegabytes-india"
				},
				{
					"name": "Turnmegabytes Ireland",
					"value": "turnmegabytes-ireland"
				},
				{
					"name": "Turnmegabytes Japan",
					"value": "turnmegabytes-japan"
				},
				{
					"name": "Turnmegabytes Singapore",
					"value": "turnmegabytes-singapore"
				},
				{
					"name": "Turnmegabytes Useast",
					"value": "turnmegabytes-useast"
				},
				{
					"name": "Turnmegabytes Uswest",
					"value": "turnmegabytes-uswest"
				},
				{
					"name": "Twilio Interconnect",
					"value": "twilio-interconnect"
				},
				{
					"name": "Verify Push",
					"value": "verify-push"
				},
				{
					"name": "Verify Totp",
					"value": "verify-totp"
				},
				{
					"name": "Verify Whatsapp Conversations Business Initiated",
					"value": "verify-whatsapp-conversations-business-initiated"
				},
				{
					"name": "Video Recordings",
					"value": "video-recordings"
				},
				{
					"name": "Virtual Agent",
					"value": "virtual-agent"
				},
				{
					"name": "Voice Insights",
					"value": "voice-insights"
				},
				{
					"name": "Voice Insights Client Insights On Demand Minute",
					"value": "voice-insights-client-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Ptsn Insights On Demand Minute",
					"value": "voice-insights-ptsn-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Sip Interface Insights On Demand Minute",
					"value": "voice-insights-sip-interface-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Sip Trunking Insights On Demand Minute",
					"value": "voice-insights-sip-trunking-insights-on-demand-minute"
				},
				{
					"name": "Wireless",
					"value": "wireless"
				},
				{
					"name": "Wireless Orders",
					"value": "wireless-orders"
				},
				{
					"name": "Wireless Orders Artwork",
					"value": "wireless-orders-artwork"
				},
				{
					"name": "Wireless Orders Bulk",
					"value": "wireless-orders-bulk"
				},
				{
					"name": "Wireless Orders Esim",
					"value": "wireless-orders-esim"
				},
				{
					"name": "Wireless Orders Starter",
					"value": "wireless-orders-starter"
				},
				{
					"name": "Wireless Usage",
					"value": "wireless-usage"
				},
				{
					"name": "Wireless Usage Commands",
					"value": "wireless-usage-commands"
				},
				{
					"name": "Wireless Usage Commands Africa",
					"value": "wireless-usage-commands-africa"
				},
				{
					"name": "Wireless Usage Commands Asia",
					"value": "wireless-usage-commands-asia"
				},
				{
					"name": "Wireless Usage Commands Centralandsouthamerica",
					"value": "wireless-usage-commands-centralandsouthamerica"
				},
				{
					"name": "Wireless Usage Commands Europe",
					"value": "wireless-usage-commands-europe"
				},
				{
					"name": "Wireless Usage Commands Home",
					"value": "wireless-usage-commands-home"
				},
				{
					"name": "Wireless Usage Commands Northamerica",
					"value": "wireless-usage-commands-northamerica"
				},
				{
					"name": "Wireless Usage Commands Oceania",
					"value": "wireless-usage-commands-oceania"
				},
				{
					"name": "Wireless Usage Commands Roaming",
					"value": "wireless-usage-commands-roaming"
				},
				{
					"name": "Wireless Usage Data",
					"value": "wireless-usage-data"
				},
				{
					"name": "Wireless Usage Data Africa",
					"value": "wireless-usage-data-africa"
				},
				{
					"name": "Wireless Usage Data Asia",
					"value": "wireless-usage-data-asia"
				},
				{
					"name": "Wireless Usage Data Centralandsouthamerica",
					"value": "wireless-usage-data-centralandsouthamerica"
				},
				{
					"name": "Wireless Usage Data Custom Additionalmb",
					"value": "wireless-usage-data-custom-additionalmb"
				},
				{
					"name": "Wireless Usage Data Custom First 5 Mb",
					"value": "wireless-usage-data-custom-first5mb"
				},
				{
					"name": "Wireless Usage Data Domestic Roaming",
					"value": "wireless-usage-data-domestic-roaming"
				},
				{
					"name": "Wireless Usage Data Europe",
					"value": "wireless-usage-data-europe"
				},
				{
					"name": "Wireless Usage Data Individual Additionalgb",
					"value": "wireless-usage-data-individual-additionalgb"
				},
				{
					"name": "Wireless Usage Data Individual Firstgb",
					"value": "wireless-usage-data-individual-firstgb"
				},
				{
					"name": "Wireless Usage Data International Roaming Canada",
					"value": "wireless-usage-data-international-roaming-canada"
				},
				{
					"name": "Wireless Usage Data International Roaming India",
					"value": "wireless-usage-data-international-roaming-india"
				},
				{
					"name": "Wireless Usage Data International Roaming Mexico",
					"value": "wireless-usage-data-international-roaming-mexico"
				},
				{
					"name": "Wireless Usage Data Northamerica",
					"value": "wireless-usage-data-northamerica"
				},
				{
					"name": "Wireless Usage Data Oceania",
					"value": "wireless-usage-data-oceania"
				},
				{
					"name": "Wireless Usage Data Pooled",
					"value": "wireless-usage-data-pooled"
				},
				{
					"name": "Wireless Usage Data Pooled Downlink",
					"value": "wireless-usage-data-pooled-downlink"
				},
				{
					"name": "Wireless Usage Data Pooled Uplink",
					"value": "wireless-usage-data-pooled-uplink"
				},
				{
					"name": "Wireless Usage Mrc",
					"value": "wireless-usage-mrc"
				},
				{
					"name": "Wireless Usage Mrc Custom",
					"value": "wireless-usage-mrc-custom"
				},
				{
					"name": "Wireless Usage Mrc Individual",
					"value": "wireless-usage-mrc-individual"
				},
				{
					"name": "Wireless Usage Mrc Pooled",
					"value": "wireless-usage-mrc-pooled"
				},
				{
					"name": "Wireless Usage Mrc Suspended",
					"value": "wireless-usage-mrc-suspended"
				},
				{
					"name": "Wireless Usage Sms",
					"value": "wireless-usage-sms"
				},
				{
					"name": "Wireless Usage Voice",
					"value": "wireless-usage-voice"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Category",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record This Month"
					]
				}
			}
		},
		{
			"displayName": "Start Date",
			"name": "StartDate",
			"description": "Only include usage that has occurred on or after this date. Specify the date in GMT and format as `YYYY-MM-DD`. You can also specify offsets from the current date, such as: `-30days`, which will set the start date to be 30 days before the current date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StartDate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record This Month"
					]
				}
			}
		},
		{
			"displayName": "End Date",
			"name": "EndDate",
			"description": "Only include usage that occurred on or before this date. Specify the date in GMT and format as `YYYY-MM-DD`.  You can also specify offsets from the current date, such as: `+30days`, which will set the end date to 30 days from the current date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EndDate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record This Month"
					]
				}
			}
		},
		{
			"displayName": "Include Subaccounts",
			"name": "IncludeSubaccounts",
			"description": "Whether to include usage from the master account and all its subaccounts. Can be: `true` (the default) to include usage from the master account and all subaccounts or `false` to retrieve usage from only the specified account.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "IncludeSubaccounts",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record This Month"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record This Month"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record This Month"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record This Month"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record This Month"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Usage/Records/Today.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Today"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the UsageRecord resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Today"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "Category",
			"description": "The [usage category](https://www.twilio.com/docs/usage/api/usage-record#usage-categories) of the UsageRecord resources to read. Only UsageRecord resources in the specified category are retrieved.",
			"default": "a2p-registration-fees",
			"type": "options",
			"options": [
				{
					"name": "A 2 P Registration Fees",
					"value": "a2p-registration-fees"
				},
				{
					"name": "Agent Conference",
					"value": "agent-conference"
				},
				{
					"name": "Amazon Polly",
					"value": "amazon-polly"
				},
				{
					"name": "Answering Machine Detection",
					"value": "answering-machine-detection"
				},
				{
					"name": "Authy Authentications",
					"value": "authy-authentications"
				},
				{
					"name": "Authy Calls Outbound",
					"value": "authy-calls-outbound"
				},
				{
					"name": "Authy Monthly Fees",
					"value": "authy-monthly-fees"
				},
				{
					"name": "Authy Phone Intelligence",
					"value": "authy-phone-intelligence"
				},
				{
					"name": "Authy Phone Verifications",
					"value": "authy-phone-verifications"
				},
				{
					"name": "Authy Sms Outbound",
					"value": "authy-sms-outbound"
				},
				{
					"name": "Call Progess Events",
					"value": "call-progess-events"
				},
				{
					"name": "Calleridlookups",
					"value": "calleridlookups"
				},
				{
					"name": "Calls",
					"value": "calls"
				},
				{
					"name": "Calls Client",
					"value": "calls-client"
				},
				{
					"name": "Calls Globalconference",
					"value": "calls-globalconference"
				},
				{
					"name": "Calls Inbound",
					"value": "calls-inbound"
				},
				{
					"name": "Calls Inbound Local",
					"value": "calls-inbound-local"
				},
				{
					"name": "Calls Inbound Mobile",
					"value": "calls-inbound-mobile"
				},
				{
					"name": "Calls Inbound Tollfree",
					"value": "calls-inbound-tollfree"
				},
				{
					"name": "Calls Outbound",
					"value": "calls-outbound"
				},
				{
					"name": "Calls Pay Verb Transactions",
					"value": "calls-pay-verb-transactions"
				},
				{
					"name": "Calls Recordings",
					"value": "calls-recordings"
				},
				{
					"name": "Calls Sip",
					"value": "calls-sip"
				},
				{
					"name": "Calls Sip Inbound",
					"value": "calls-sip-inbound"
				},
				{
					"name": "Calls Sip Outbound",
					"value": "calls-sip-outbound"
				},
				{
					"name": "Calls Transfers",
					"value": "calls-transfers"
				},
				{
					"name": "Carrier Lookups",
					"value": "carrier-lookups"
				},
				{
					"name": "Conversations",
					"value": "conversations"
				},
				{
					"name": "Conversations Api Requests",
					"value": "conversations-api-requests"
				},
				{
					"name": "Conversations Conversation Events",
					"value": "conversations-conversation-events"
				},
				{
					"name": "Conversations Endpoint Connectivity",
					"value": "conversations-endpoint-connectivity"
				},
				{
					"name": "Conversations Events",
					"value": "conversations-events"
				},
				{
					"name": "Conversations Participant Events",
					"value": "conversations-participant-events"
				},
				{
					"name": "Conversations Participants",
					"value": "conversations-participants"
				},
				{
					"name": "Cps",
					"value": "cps"
				},
				{
					"name": "Flex Usage",
					"value": "flex-usage"
				},
				{
					"name": "Fraud Lookups",
					"value": "fraud-lookups"
				},
				{
					"name": "Group Rooms",
					"value": "group-rooms"
				},
				{
					"name": "Group Rooms Data Track",
					"value": "group-rooms-data-track"
				},
				{
					"name": "Group Rooms Encrypted Media Recorded",
					"value": "group-rooms-encrypted-media-recorded"
				},
				{
					"name": "Group Rooms Media Downloaded",
					"value": "group-rooms-media-downloaded"
				},
				{
					"name": "Group Rooms Media Recorded",
					"value": "group-rooms-media-recorded"
				},
				{
					"name": "Group Rooms Media Routed",
					"value": "group-rooms-media-routed"
				},
				{
					"name": "Group Rooms Media Stored",
					"value": "group-rooms-media-stored"
				},
				{
					"name": "Group Rooms Participant Minutes",
					"value": "group-rooms-participant-minutes"
				},
				{
					"name": "Group Rooms Recorded Minutes",
					"value": "group-rooms-recorded-minutes"
				},
				{
					"name": "Imp V 1 Usage",
					"value": "imp-v1-usage"
				},
				{
					"name": "Lookups",
					"value": "lookups"
				},
				{
					"name": "Marketplace",
					"value": "marketplace"
				},
				{
					"name": "Marketplace Algorithmia Named Entity Recognition",
					"value": "marketplace-algorithmia-named-entity-recognition"
				},
				{
					"name": "Marketplace Cadence Transcription",
					"value": "marketplace-cadence-transcription"
				},
				{
					"name": "Marketplace Cadence Translation",
					"value": "marketplace-cadence-translation"
				},
				{
					"name": "Marketplace Capio Speech To Text",
					"value": "marketplace-capio-speech-to-text"
				},
				{
					"name": "Marketplace Convriza Ababa",
					"value": "marketplace-convriza-ababa"
				},
				{
					"name": "Marketplace Deepgram Phrase Detector",
					"value": "marketplace-deepgram-phrase-detector"
				},
				{
					"name": "Marketplace Digital Segment Business Info",
					"value": "marketplace-digital-segment-business-info"
				},
				{
					"name": "Marketplace Facebook Offline Conversions",
					"value": "marketplace-facebook-offline-conversions"
				},
				{
					"name": "Marketplace Google Speech To Text",
					"value": "marketplace-google-speech-to-text"
				},
				{
					"name": "Marketplace Ibm Watson Message Insights",
					"value": "marketplace-ibm-watson-message-insights"
				},
				{
					"name": "Marketplace Ibm Watson Message Sentiment",
					"value": "marketplace-ibm-watson-message-sentiment"
				},
				{
					"name": "Marketplace Ibm Watson Recording Analysis",
					"value": "marketplace-ibm-watson-recording-analysis"
				},
				{
					"name": "Marketplace Ibm Watson Tone Analyzer",
					"value": "marketplace-ibm-watson-tone-analyzer"
				},
				{
					"name": "Marketplace Icehook Systems Scout",
					"value": "marketplace-icehook-systems-scout"
				},
				{
					"name": "Marketplace Infogroup Dataaxle Bizinfo",
					"value": "marketplace-infogroup-dataaxle-bizinfo"
				},
				{
					"name": "Marketplace Keen Io Contact Center Analytics",
					"value": "marketplace-keen-io-contact-center-analytics"
				},
				{
					"name": "Marketplace Marchex Cleancall",
					"value": "marketplace-marchex-cleancall"
				},
				{
					"name": "Marketplace Marchex Sentiment Analysis For Sms",
					"value": "marketplace-marchex-sentiment-analysis-for-sms"
				},
				{
					"name": "Marketplace Marketplace Nextcaller Social Id",
					"value": "marketplace-marketplace-nextcaller-social-id"
				},
				{
					"name": "Marketplace Mobile Commons Opt Out Classifier",
					"value": "marketplace-mobile-commons-opt-out-classifier"
				},
				{
					"name": "Marketplace Nexiwave Voicemail To Text",
					"value": "marketplace-nexiwave-voicemail-to-text"
				},
				{
					"name": "Marketplace Nextcaller Advanced Caller Identification",
					"value": "marketplace-nextcaller-advanced-caller-identification"
				},
				{
					"name": "Marketplace Nomorobo Spam Score",
					"value": "marketplace-nomorobo-spam-score"
				},
				{
					"name": "Marketplace Payfone Tcpa Compliance",
					"value": "marketplace-payfone-tcpa-compliance"
				},
				{
					"name": "Marketplace Remeeting Automatic Speech Recognition",
					"value": "marketplace-remeeting-automatic-speech-recognition"
				},
				{
					"name": "Marketplace Tcpa Defense Solutions Blacklist Feed",
					"value": "marketplace-tcpa-defense-solutions-blacklist-feed"
				},
				{
					"name": "Marketplace Telo Opencnam",
					"value": "marketplace-telo-opencnam"
				},
				{
					"name": "Marketplace Truecnam True Spam",
					"value": "marketplace-truecnam-true-spam"
				},
				{
					"name": "Marketplace Twilio Caller Name Lookup Us",
					"value": "marketplace-twilio-caller-name-lookup-us"
				},
				{
					"name": "Marketplace Twilio Carrier Information Lookup",
					"value": "marketplace-twilio-carrier-information-lookup"
				},
				{
					"name": "Marketplace Voicebase Pci",
					"value": "marketplace-voicebase-pci"
				},
				{
					"name": "Marketplace Voicebase Transcription",
					"value": "marketplace-voicebase-transcription"
				},
				{
					"name": "Marketplace Voicebase Transcription Custom Vocabulary",
					"value": "marketplace-voicebase-transcription-custom-vocabulary"
				},
				{
					"name": "Marketplace Whitepages Pro Caller Identification",
					"value": "marketplace-whitepages-pro-caller-identification"
				},
				{
					"name": "Marketplace Whitepages Pro Phone Intelligence",
					"value": "marketplace-whitepages-pro-phone-intelligence"
				},
				{
					"name": "Marketplace Whitepages Pro Phone Reputation",
					"value": "marketplace-whitepages-pro-phone-reputation"
				},
				{
					"name": "Marketplace Wolfarm Spoken Results",
					"value": "marketplace-wolfarm-spoken-results"
				},
				{
					"name": "Marketplace Wolfram Short Answer",
					"value": "marketplace-wolfram-short-answer"
				},
				{
					"name": "Marketplace Ytica Contact Center Reporting Analytics",
					"value": "marketplace-ytica-contact-center-reporting-analytics"
				},
				{
					"name": "Mediastorage",
					"value": "mediastorage"
				},
				{
					"name": "Mms",
					"value": "mms"
				},
				{
					"name": "Mms Inbound",
					"value": "mms-inbound"
				},
				{
					"name": "Mms Inbound Longcode",
					"value": "mms-inbound-longcode"
				},
				{
					"name": "Mms Inbound Shortcode",
					"value": "mms-inbound-shortcode"
				},
				{
					"name": "Mms Messages Carrierfees",
					"value": "mms-messages-carrierfees"
				},
				{
					"name": "Mms Outbound",
					"value": "mms-outbound"
				},
				{
					"name": "Mms Outbound Longcode",
					"value": "mms-outbound-longcode"
				},
				{
					"name": "Mms Outbound Shortcode",
					"value": "mms-outbound-shortcode"
				},
				{
					"name": "Monitor Reads",
					"value": "monitor-reads"
				},
				{
					"name": "Monitor Storage",
					"value": "monitor-storage"
				},
				{
					"name": "Monitor Writes",
					"value": "monitor-writes"
				},
				{
					"name": "Notify",
					"value": "notify"
				},
				{
					"name": "Notify Actions Attempts",
					"value": "notify-actions-attempts"
				},
				{
					"name": "Notify Channels",
					"value": "notify-channels"
				},
				{
					"name": "Number Format Lookups",
					"value": "number-format-lookups"
				},
				{
					"name": "Pchat",
					"value": "pchat"
				},
				{
					"name": "Pchat Users",
					"value": "pchat-users"
				},
				{
					"name": "Peer To Peer Rooms Participant Minutes",
					"value": "peer-to-peer-rooms-participant-minutes"
				},
				{
					"name": "Pfax",
					"value": "pfax"
				},
				{
					"name": "Pfax Minutes",
					"value": "pfax-minutes"
				},
				{
					"name": "Pfax Minutes Inbound",
					"value": "pfax-minutes-inbound"
				},
				{
					"name": "Pfax Minutes Outbound",
					"value": "pfax-minutes-outbound"
				},
				{
					"name": "Pfax Pages",
					"value": "pfax-pages"
				},
				{
					"name": "Phonenumbers",
					"value": "phonenumbers"
				},
				{
					"name": "Phonenumbers Cps",
					"value": "phonenumbers-cps"
				},
				{
					"name": "Phonenumbers Emergency",
					"value": "phonenumbers-emergency"
				},
				{
					"name": "Phonenumbers Local",
					"value": "phonenumbers-local"
				},
				{
					"name": "Phonenumbers Mobile",
					"value": "phonenumbers-mobile"
				},
				{
					"name": "Phonenumbers Setups",
					"value": "phonenumbers-setups"
				},
				{
					"name": "Phonenumbers Tollfree",
					"value": "phonenumbers-tollfree"
				},
				{
					"name": "Premiumsupport",
					"value": "premiumsupport"
				},
				{
					"name": "Proxy",
					"value": "proxy"
				},
				{
					"name": "Proxy Active Sessions",
					"value": "proxy-active-sessions"
				},
				{
					"name": "Pstnconnectivity",
					"value": "pstnconnectivity"
				},
				{
					"name": "Pv",
					"value": "pv"
				},
				{
					"name": "Pv Composition Media Downloaded",
					"value": "pv-composition-media-downloaded"
				},
				{
					"name": "Pv Composition Media Encrypted",
					"value": "pv-composition-media-encrypted"
				},
				{
					"name": "Pv Composition Media Stored",
					"value": "pv-composition-media-stored"
				},
				{
					"name": "Pv Composition Minutes",
					"value": "pv-composition-minutes"
				},
				{
					"name": "Pv Recording Compositions",
					"value": "pv-recording-compositions"
				},
				{
					"name": "Pv Room Participants",
					"value": "pv-room-participants"
				},
				{
					"name": "Pv Room Participants Au 1",
					"value": "pv-room-participants-au1"
				},
				{
					"name": "Pv Room Participants Br 1",
					"value": "pv-room-participants-br1"
				},
				{
					"name": "Pv Room Participants Ie 1",
					"value": "pv-room-participants-ie1"
				},
				{
					"name": "Pv Room Participants Jp 1",
					"value": "pv-room-participants-jp1"
				},
				{
					"name": "Pv Room Participants Sg 1",
					"value": "pv-room-participants-sg1"
				},
				{
					"name": "Pv Room Participants Us 1",
					"value": "pv-room-participants-us1"
				},
				{
					"name": "Pv Room Participants Us 2",
					"value": "pv-room-participants-us2"
				},
				{
					"name": "Pv Rooms",
					"value": "pv-rooms"
				},
				{
					"name": "Pv Sip Endpoint Registrations",
					"value": "pv-sip-endpoint-registrations"
				},
				{
					"name": "Recordings",
					"value": "recordings"
				},
				{
					"name": "Recordingstorage",
					"value": "recordingstorage"
				},
				{
					"name": "Rooms Group Bandwidth",
					"value": "rooms-group-bandwidth"
				},
				{
					"name": "Rooms Group Minutes",
					"value": "rooms-group-minutes"
				},
				{
					"name": "Rooms Peer To Peer Minutes",
					"value": "rooms-peer-to-peer-minutes"
				},
				{
					"name": "Shortcodes",
					"value": "shortcodes"
				},
				{
					"name": "Shortcodes Customerowned",
					"value": "shortcodes-customerowned"
				},
				{
					"name": "Shortcodes Mms Enablement",
					"value": "shortcodes-mms-enablement"
				},
				{
					"name": "Shortcodes Mps",
					"value": "shortcodes-mps"
				},
				{
					"name": "Shortcodes Random",
					"value": "shortcodes-random"
				},
				{
					"name": "Shortcodes Uk",
					"value": "shortcodes-uk"
				},
				{
					"name": "Shortcodes Vanity",
					"value": "shortcodes-vanity"
				},
				{
					"name": "Small Group Rooms",
					"value": "small-group-rooms"
				},
				{
					"name": "Small Group Rooms Data Track",
					"value": "small-group-rooms-data-track"
				},
				{
					"name": "Small Group Rooms Participant Minutes",
					"value": "small-group-rooms-participant-minutes"
				},
				{
					"name": "Sms",
					"value": "sms"
				},
				{
					"name": "Sms Inbound",
					"value": "sms-inbound"
				},
				{
					"name": "Sms Inbound Longcode",
					"value": "sms-inbound-longcode"
				},
				{
					"name": "Sms Inbound Shortcode",
					"value": "sms-inbound-shortcode"
				},
				{
					"name": "Sms Messages Carrierfees",
					"value": "sms-messages-carrierfees"
				},
				{
					"name": "Sms Messages Features",
					"value": "sms-messages-features"
				},
				{
					"name": "Sms Messages Features Senderid",
					"value": "sms-messages-features-senderid"
				},
				{
					"name": "Sms Outbound",
					"value": "sms-outbound"
				},
				{
					"name": "Sms Outbound Content Inspection",
					"value": "sms-outbound-content-inspection"
				},
				{
					"name": "Sms Outbound Longcode",
					"value": "sms-outbound-longcode"
				},
				{
					"name": "Sms Outbound Shortcode",
					"value": "sms-outbound-shortcode"
				},
				{
					"name": "Speech Recognition",
					"value": "speech-recognition"
				},
				{
					"name": "Studio Engagements",
					"value": "studio-engagements"
				},
				{
					"name": "Sync",
					"value": "sync"
				},
				{
					"name": "Sync Actions",
					"value": "sync-actions"
				},
				{
					"name": "Sync Endpoint Hours",
					"value": "sync-endpoint-hours"
				},
				{
					"name": "Sync Endpoint Hours Above Daily Cap",
					"value": "sync-endpoint-hours-above-daily-cap"
				},
				{
					"name": "Taskrouter Tasks",
					"value": "taskrouter-tasks"
				},
				{
					"name": "Totalprice",
					"value": "totalprice"
				},
				{
					"name": "Transcriptions",
					"value": "transcriptions"
				},
				{
					"name": "Trunking Cps",
					"value": "trunking-cps"
				},
				{
					"name": "Trunking Emergency Calls",
					"value": "trunking-emergency-calls"
				},
				{
					"name": "Trunking Origination",
					"value": "trunking-origination"
				},
				{
					"name": "Trunking Origination Local",
					"value": "trunking-origination-local"
				},
				{
					"name": "Trunking Origination Mobile",
					"value": "trunking-origination-mobile"
				},
				{
					"name": "Trunking Origination Tollfree",
					"value": "trunking-origination-tollfree"
				},
				{
					"name": "Trunking Recordings",
					"value": "trunking-recordings"
				},
				{
					"name": "Trunking Secure",
					"value": "trunking-secure"
				},
				{
					"name": "Trunking Termination",
					"value": "trunking-termination"
				},
				{
					"name": "Turnmegabytes",
					"value": "turnmegabytes"
				},
				{
					"name": "Turnmegabytes Australia",
					"value": "turnmegabytes-australia"
				},
				{
					"name": "Turnmegabytes Brasil",
					"value": "turnmegabytes-brasil"
				},
				{
					"name": "Turnmegabytes Germany",
					"value": "turnmegabytes-germany"
				},
				{
					"name": "Turnmegabytes India",
					"value": "turnmegabytes-india"
				},
				{
					"name": "Turnmegabytes Ireland",
					"value": "turnmegabytes-ireland"
				},
				{
					"name": "Turnmegabytes Japan",
					"value": "turnmegabytes-japan"
				},
				{
					"name": "Turnmegabytes Singapore",
					"value": "turnmegabytes-singapore"
				},
				{
					"name": "Turnmegabytes Useast",
					"value": "turnmegabytes-useast"
				},
				{
					"name": "Turnmegabytes Uswest",
					"value": "turnmegabytes-uswest"
				},
				{
					"name": "Twilio Interconnect",
					"value": "twilio-interconnect"
				},
				{
					"name": "Verify Push",
					"value": "verify-push"
				},
				{
					"name": "Verify Totp",
					"value": "verify-totp"
				},
				{
					"name": "Verify Whatsapp Conversations Business Initiated",
					"value": "verify-whatsapp-conversations-business-initiated"
				},
				{
					"name": "Video Recordings",
					"value": "video-recordings"
				},
				{
					"name": "Virtual Agent",
					"value": "virtual-agent"
				},
				{
					"name": "Voice Insights",
					"value": "voice-insights"
				},
				{
					"name": "Voice Insights Client Insights On Demand Minute",
					"value": "voice-insights-client-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Ptsn Insights On Demand Minute",
					"value": "voice-insights-ptsn-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Sip Interface Insights On Demand Minute",
					"value": "voice-insights-sip-interface-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Sip Trunking Insights On Demand Minute",
					"value": "voice-insights-sip-trunking-insights-on-demand-minute"
				},
				{
					"name": "Wireless",
					"value": "wireless"
				},
				{
					"name": "Wireless Orders",
					"value": "wireless-orders"
				},
				{
					"name": "Wireless Orders Artwork",
					"value": "wireless-orders-artwork"
				},
				{
					"name": "Wireless Orders Bulk",
					"value": "wireless-orders-bulk"
				},
				{
					"name": "Wireless Orders Esim",
					"value": "wireless-orders-esim"
				},
				{
					"name": "Wireless Orders Starter",
					"value": "wireless-orders-starter"
				},
				{
					"name": "Wireless Usage",
					"value": "wireless-usage"
				},
				{
					"name": "Wireless Usage Commands",
					"value": "wireless-usage-commands"
				},
				{
					"name": "Wireless Usage Commands Africa",
					"value": "wireless-usage-commands-africa"
				},
				{
					"name": "Wireless Usage Commands Asia",
					"value": "wireless-usage-commands-asia"
				},
				{
					"name": "Wireless Usage Commands Centralandsouthamerica",
					"value": "wireless-usage-commands-centralandsouthamerica"
				},
				{
					"name": "Wireless Usage Commands Europe",
					"value": "wireless-usage-commands-europe"
				},
				{
					"name": "Wireless Usage Commands Home",
					"value": "wireless-usage-commands-home"
				},
				{
					"name": "Wireless Usage Commands Northamerica",
					"value": "wireless-usage-commands-northamerica"
				},
				{
					"name": "Wireless Usage Commands Oceania",
					"value": "wireless-usage-commands-oceania"
				},
				{
					"name": "Wireless Usage Commands Roaming",
					"value": "wireless-usage-commands-roaming"
				},
				{
					"name": "Wireless Usage Data",
					"value": "wireless-usage-data"
				},
				{
					"name": "Wireless Usage Data Africa",
					"value": "wireless-usage-data-africa"
				},
				{
					"name": "Wireless Usage Data Asia",
					"value": "wireless-usage-data-asia"
				},
				{
					"name": "Wireless Usage Data Centralandsouthamerica",
					"value": "wireless-usage-data-centralandsouthamerica"
				},
				{
					"name": "Wireless Usage Data Custom Additionalmb",
					"value": "wireless-usage-data-custom-additionalmb"
				},
				{
					"name": "Wireless Usage Data Custom First 5 Mb",
					"value": "wireless-usage-data-custom-first5mb"
				},
				{
					"name": "Wireless Usage Data Domestic Roaming",
					"value": "wireless-usage-data-domestic-roaming"
				},
				{
					"name": "Wireless Usage Data Europe",
					"value": "wireless-usage-data-europe"
				},
				{
					"name": "Wireless Usage Data Individual Additionalgb",
					"value": "wireless-usage-data-individual-additionalgb"
				},
				{
					"name": "Wireless Usage Data Individual Firstgb",
					"value": "wireless-usage-data-individual-firstgb"
				},
				{
					"name": "Wireless Usage Data International Roaming Canada",
					"value": "wireless-usage-data-international-roaming-canada"
				},
				{
					"name": "Wireless Usage Data International Roaming India",
					"value": "wireless-usage-data-international-roaming-india"
				},
				{
					"name": "Wireless Usage Data International Roaming Mexico",
					"value": "wireless-usage-data-international-roaming-mexico"
				},
				{
					"name": "Wireless Usage Data Northamerica",
					"value": "wireless-usage-data-northamerica"
				},
				{
					"name": "Wireless Usage Data Oceania",
					"value": "wireless-usage-data-oceania"
				},
				{
					"name": "Wireless Usage Data Pooled",
					"value": "wireless-usage-data-pooled"
				},
				{
					"name": "Wireless Usage Data Pooled Downlink",
					"value": "wireless-usage-data-pooled-downlink"
				},
				{
					"name": "Wireless Usage Data Pooled Uplink",
					"value": "wireless-usage-data-pooled-uplink"
				},
				{
					"name": "Wireless Usage Mrc",
					"value": "wireless-usage-mrc"
				},
				{
					"name": "Wireless Usage Mrc Custom",
					"value": "wireless-usage-mrc-custom"
				},
				{
					"name": "Wireless Usage Mrc Individual",
					"value": "wireless-usage-mrc-individual"
				},
				{
					"name": "Wireless Usage Mrc Pooled",
					"value": "wireless-usage-mrc-pooled"
				},
				{
					"name": "Wireless Usage Mrc Suspended",
					"value": "wireless-usage-mrc-suspended"
				},
				{
					"name": "Wireless Usage Sms",
					"value": "wireless-usage-sms"
				},
				{
					"name": "Wireless Usage Voice",
					"value": "wireless-usage-voice"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Category",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Today"
					]
				}
			}
		},
		{
			"displayName": "Start Date",
			"name": "StartDate",
			"description": "Only include usage that has occurred on or after this date. Specify the date in GMT and format as `YYYY-MM-DD`. You can also specify offsets from the current date, such as: `-30days`, which will set the start date to be 30 days before the current date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StartDate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Today"
					]
				}
			}
		},
		{
			"displayName": "End Date",
			"name": "EndDate",
			"description": "Only include usage that occurred on or before this date. Specify the date in GMT and format as `YYYY-MM-DD`.  You can also specify offsets from the current date, such as: `+30days`, which will set the end date to 30 days from the current date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EndDate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Today"
					]
				}
			}
		},
		{
			"displayName": "Include Subaccounts",
			"name": "IncludeSubaccounts",
			"description": "Whether to include usage from the master account and all its subaccounts. Can be: `true` (the default) to include usage from the master account and all subaccounts or `false` to retrieve usage from only the specified account.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "IncludeSubaccounts",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Today"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Today"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Today"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Today"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Today"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Usage/Records/Yearly.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Yearly"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the UsageRecord resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Yearly"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "Category",
			"description": "The [usage category](https://www.twilio.com/docs/usage/api/usage-record#usage-categories) of the UsageRecord resources to read. Only UsageRecord resources in the specified category are retrieved.",
			"default": "a2p-registration-fees",
			"type": "options",
			"options": [
				{
					"name": "A 2 P Registration Fees",
					"value": "a2p-registration-fees"
				},
				{
					"name": "Agent Conference",
					"value": "agent-conference"
				},
				{
					"name": "Amazon Polly",
					"value": "amazon-polly"
				},
				{
					"name": "Answering Machine Detection",
					"value": "answering-machine-detection"
				},
				{
					"name": "Authy Authentications",
					"value": "authy-authentications"
				},
				{
					"name": "Authy Calls Outbound",
					"value": "authy-calls-outbound"
				},
				{
					"name": "Authy Monthly Fees",
					"value": "authy-monthly-fees"
				},
				{
					"name": "Authy Phone Intelligence",
					"value": "authy-phone-intelligence"
				},
				{
					"name": "Authy Phone Verifications",
					"value": "authy-phone-verifications"
				},
				{
					"name": "Authy Sms Outbound",
					"value": "authy-sms-outbound"
				},
				{
					"name": "Call Progess Events",
					"value": "call-progess-events"
				},
				{
					"name": "Calleridlookups",
					"value": "calleridlookups"
				},
				{
					"name": "Calls",
					"value": "calls"
				},
				{
					"name": "Calls Client",
					"value": "calls-client"
				},
				{
					"name": "Calls Globalconference",
					"value": "calls-globalconference"
				},
				{
					"name": "Calls Inbound",
					"value": "calls-inbound"
				},
				{
					"name": "Calls Inbound Local",
					"value": "calls-inbound-local"
				},
				{
					"name": "Calls Inbound Mobile",
					"value": "calls-inbound-mobile"
				},
				{
					"name": "Calls Inbound Tollfree",
					"value": "calls-inbound-tollfree"
				},
				{
					"name": "Calls Outbound",
					"value": "calls-outbound"
				},
				{
					"name": "Calls Pay Verb Transactions",
					"value": "calls-pay-verb-transactions"
				},
				{
					"name": "Calls Recordings",
					"value": "calls-recordings"
				},
				{
					"name": "Calls Sip",
					"value": "calls-sip"
				},
				{
					"name": "Calls Sip Inbound",
					"value": "calls-sip-inbound"
				},
				{
					"name": "Calls Sip Outbound",
					"value": "calls-sip-outbound"
				},
				{
					"name": "Calls Transfers",
					"value": "calls-transfers"
				},
				{
					"name": "Carrier Lookups",
					"value": "carrier-lookups"
				},
				{
					"name": "Conversations",
					"value": "conversations"
				},
				{
					"name": "Conversations Api Requests",
					"value": "conversations-api-requests"
				},
				{
					"name": "Conversations Conversation Events",
					"value": "conversations-conversation-events"
				},
				{
					"name": "Conversations Endpoint Connectivity",
					"value": "conversations-endpoint-connectivity"
				},
				{
					"name": "Conversations Events",
					"value": "conversations-events"
				},
				{
					"name": "Conversations Participant Events",
					"value": "conversations-participant-events"
				},
				{
					"name": "Conversations Participants",
					"value": "conversations-participants"
				},
				{
					"name": "Cps",
					"value": "cps"
				},
				{
					"name": "Flex Usage",
					"value": "flex-usage"
				},
				{
					"name": "Fraud Lookups",
					"value": "fraud-lookups"
				},
				{
					"name": "Group Rooms",
					"value": "group-rooms"
				},
				{
					"name": "Group Rooms Data Track",
					"value": "group-rooms-data-track"
				},
				{
					"name": "Group Rooms Encrypted Media Recorded",
					"value": "group-rooms-encrypted-media-recorded"
				},
				{
					"name": "Group Rooms Media Downloaded",
					"value": "group-rooms-media-downloaded"
				},
				{
					"name": "Group Rooms Media Recorded",
					"value": "group-rooms-media-recorded"
				},
				{
					"name": "Group Rooms Media Routed",
					"value": "group-rooms-media-routed"
				},
				{
					"name": "Group Rooms Media Stored",
					"value": "group-rooms-media-stored"
				},
				{
					"name": "Group Rooms Participant Minutes",
					"value": "group-rooms-participant-minutes"
				},
				{
					"name": "Group Rooms Recorded Minutes",
					"value": "group-rooms-recorded-minutes"
				},
				{
					"name": "Imp V 1 Usage",
					"value": "imp-v1-usage"
				},
				{
					"name": "Lookups",
					"value": "lookups"
				},
				{
					"name": "Marketplace",
					"value": "marketplace"
				},
				{
					"name": "Marketplace Algorithmia Named Entity Recognition",
					"value": "marketplace-algorithmia-named-entity-recognition"
				},
				{
					"name": "Marketplace Cadence Transcription",
					"value": "marketplace-cadence-transcription"
				},
				{
					"name": "Marketplace Cadence Translation",
					"value": "marketplace-cadence-translation"
				},
				{
					"name": "Marketplace Capio Speech To Text",
					"value": "marketplace-capio-speech-to-text"
				},
				{
					"name": "Marketplace Convriza Ababa",
					"value": "marketplace-convriza-ababa"
				},
				{
					"name": "Marketplace Deepgram Phrase Detector",
					"value": "marketplace-deepgram-phrase-detector"
				},
				{
					"name": "Marketplace Digital Segment Business Info",
					"value": "marketplace-digital-segment-business-info"
				},
				{
					"name": "Marketplace Facebook Offline Conversions",
					"value": "marketplace-facebook-offline-conversions"
				},
				{
					"name": "Marketplace Google Speech To Text",
					"value": "marketplace-google-speech-to-text"
				},
				{
					"name": "Marketplace Ibm Watson Message Insights",
					"value": "marketplace-ibm-watson-message-insights"
				},
				{
					"name": "Marketplace Ibm Watson Message Sentiment",
					"value": "marketplace-ibm-watson-message-sentiment"
				},
				{
					"name": "Marketplace Ibm Watson Recording Analysis",
					"value": "marketplace-ibm-watson-recording-analysis"
				},
				{
					"name": "Marketplace Ibm Watson Tone Analyzer",
					"value": "marketplace-ibm-watson-tone-analyzer"
				},
				{
					"name": "Marketplace Icehook Systems Scout",
					"value": "marketplace-icehook-systems-scout"
				},
				{
					"name": "Marketplace Infogroup Dataaxle Bizinfo",
					"value": "marketplace-infogroup-dataaxle-bizinfo"
				},
				{
					"name": "Marketplace Keen Io Contact Center Analytics",
					"value": "marketplace-keen-io-contact-center-analytics"
				},
				{
					"name": "Marketplace Marchex Cleancall",
					"value": "marketplace-marchex-cleancall"
				},
				{
					"name": "Marketplace Marchex Sentiment Analysis For Sms",
					"value": "marketplace-marchex-sentiment-analysis-for-sms"
				},
				{
					"name": "Marketplace Marketplace Nextcaller Social Id",
					"value": "marketplace-marketplace-nextcaller-social-id"
				},
				{
					"name": "Marketplace Mobile Commons Opt Out Classifier",
					"value": "marketplace-mobile-commons-opt-out-classifier"
				},
				{
					"name": "Marketplace Nexiwave Voicemail To Text",
					"value": "marketplace-nexiwave-voicemail-to-text"
				},
				{
					"name": "Marketplace Nextcaller Advanced Caller Identification",
					"value": "marketplace-nextcaller-advanced-caller-identification"
				},
				{
					"name": "Marketplace Nomorobo Spam Score",
					"value": "marketplace-nomorobo-spam-score"
				},
				{
					"name": "Marketplace Payfone Tcpa Compliance",
					"value": "marketplace-payfone-tcpa-compliance"
				},
				{
					"name": "Marketplace Remeeting Automatic Speech Recognition",
					"value": "marketplace-remeeting-automatic-speech-recognition"
				},
				{
					"name": "Marketplace Tcpa Defense Solutions Blacklist Feed",
					"value": "marketplace-tcpa-defense-solutions-blacklist-feed"
				},
				{
					"name": "Marketplace Telo Opencnam",
					"value": "marketplace-telo-opencnam"
				},
				{
					"name": "Marketplace Truecnam True Spam",
					"value": "marketplace-truecnam-true-spam"
				},
				{
					"name": "Marketplace Twilio Caller Name Lookup Us",
					"value": "marketplace-twilio-caller-name-lookup-us"
				},
				{
					"name": "Marketplace Twilio Carrier Information Lookup",
					"value": "marketplace-twilio-carrier-information-lookup"
				},
				{
					"name": "Marketplace Voicebase Pci",
					"value": "marketplace-voicebase-pci"
				},
				{
					"name": "Marketplace Voicebase Transcription",
					"value": "marketplace-voicebase-transcription"
				},
				{
					"name": "Marketplace Voicebase Transcription Custom Vocabulary",
					"value": "marketplace-voicebase-transcription-custom-vocabulary"
				},
				{
					"name": "Marketplace Whitepages Pro Caller Identification",
					"value": "marketplace-whitepages-pro-caller-identification"
				},
				{
					"name": "Marketplace Whitepages Pro Phone Intelligence",
					"value": "marketplace-whitepages-pro-phone-intelligence"
				},
				{
					"name": "Marketplace Whitepages Pro Phone Reputation",
					"value": "marketplace-whitepages-pro-phone-reputation"
				},
				{
					"name": "Marketplace Wolfarm Spoken Results",
					"value": "marketplace-wolfarm-spoken-results"
				},
				{
					"name": "Marketplace Wolfram Short Answer",
					"value": "marketplace-wolfram-short-answer"
				},
				{
					"name": "Marketplace Ytica Contact Center Reporting Analytics",
					"value": "marketplace-ytica-contact-center-reporting-analytics"
				},
				{
					"name": "Mediastorage",
					"value": "mediastorage"
				},
				{
					"name": "Mms",
					"value": "mms"
				},
				{
					"name": "Mms Inbound",
					"value": "mms-inbound"
				},
				{
					"name": "Mms Inbound Longcode",
					"value": "mms-inbound-longcode"
				},
				{
					"name": "Mms Inbound Shortcode",
					"value": "mms-inbound-shortcode"
				},
				{
					"name": "Mms Messages Carrierfees",
					"value": "mms-messages-carrierfees"
				},
				{
					"name": "Mms Outbound",
					"value": "mms-outbound"
				},
				{
					"name": "Mms Outbound Longcode",
					"value": "mms-outbound-longcode"
				},
				{
					"name": "Mms Outbound Shortcode",
					"value": "mms-outbound-shortcode"
				},
				{
					"name": "Monitor Reads",
					"value": "monitor-reads"
				},
				{
					"name": "Monitor Storage",
					"value": "monitor-storage"
				},
				{
					"name": "Monitor Writes",
					"value": "monitor-writes"
				},
				{
					"name": "Notify",
					"value": "notify"
				},
				{
					"name": "Notify Actions Attempts",
					"value": "notify-actions-attempts"
				},
				{
					"name": "Notify Channels",
					"value": "notify-channels"
				},
				{
					"name": "Number Format Lookups",
					"value": "number-format-lookups"
				},
				{
					"name": "Pchat",
					"value": "pchat"
				},
				{
					"name": "Pchat Users",
					"value": "pchat-users"
				},
				{
					"name": "Peer To Peer Rooms Participant Minutes",
					"value": "peer-to-peer-rooms-participant-minutes"
				},
				{
					"name": "Pfax",
					"value": "pfax"
				},
				{
					"name": "Pfax Minutes",
					"value": "pfax-minutes"
				},
				{
					"name": "Pfax Minutes Inbound",
					"value": "pfax-minutes-inbound"
				},
				{
					"name": "Pfax Minutes Outbound",
					"value": "pfax-minutes-outbound"
				},
				{
					"name": "Pfax Pages",
					"value": "pfax-pages"
				},
				{
					"name": "Phonenumbers",
					"value": "phonenumbers"
				},
				{
					"name": "Phonenumbers Cps",
					"value": "phonenumbers-cps"
				},
				{
					"name": "Phonenumbers Emergency",
					"value": "phonenumbers-emergency"
				},
				{
					"name": "Phonenumbers Local",
					"value": "phonenumbers-local"
				},
				{
					"name": "Phonenumbers Mobile",
					"value": "phonenumbers-mobile"
				},
				{
					"name": "Phonenumbers Setups",
					"value": "phonenumbers-setups"
				},
				{
					"name": "Phonenumbers Tollfree",
					"value": "phonenumbers-tollfree"
				},
				{
					"name": "Premiumsupport",
					"value": "premiumsupport"
				},
				{
					"name": "Proxy",
					"value": "proxy"
				},
				{
					"name": "Proxy Active Sessions",
					"value": "proxy-active-sessions"
				},
				{
					"name": "Pstnconnectivity",
					"value": "pstnconnectivity"
				},
				{
					"name": "Pv",
					"value": "pv"
				},
				{
					"name": "Pv Composition Media Downloaded",
					"value": "pv-composition-media-downloaded"
				},
				{
					"name": "Pv Composition Media Encrypted",
					"value": "pv-composition-media-encrypted"
				},
				{
					"name": "Pv Composition Media Stored",
					"value": "pv-composition-media-stored"
				},
				{
					"name": "Pv Composition Minutes",
					"value": "pv-composition-minutes"
				},
				{
					"name": "Pv Recording Compositions",
					"value": "pv-recording-compositions"
				},
				{
					"name": "Pv Room Participants",
					"value": "pv-room-participants"
				},
				{
					"name": "Pv Room Participants Au 1",
					"value": "pv-room-participants-au1"
				},
				{
					"name": "Pv Room Participants Br 1",
					"value": "pv-room-participants-br1"
				},
				{
					"name": "Pv Room Participants Ie 1",
					"value": "pv-room-participants-ie1"
				},
				{
					"name": "Pv Room Participants Jp 1",
					"value": "pv-room-participants-jp1"
				},
				{
					"name": "Pv Room Participants Sg 1",
					"value": "pv-room-participants-sg1"
				},
				{
					"name": "Pv Room Participants Us 1",
					"value": "pv-room-participants-us1"
				},
				{
					"name": "Pv Room Participants Us 2",
					"value": "pv-room-participants-us2"
				},
				{
					"name": "Pv Rooms",
					"value": "pv-rooms"
				},
				{
					"name": "Pv Sip Endpoint Registrations",
					"value": "pv-sip-endpoint-registrations"
				},
				{
					"name": "Recordings",
					"value": "recordings"
				},
				{
					"name": "Recordingstorage",
					"value": "recordingstorage"
				},
				{
					"name": "Rooms Group Bandwidth",
					"value": "rooms-group-bandwidth"
				},
				{
					"name": "Rooms Group Minutes",
					"value": "rooms-group-minutes"
				},
				{
					"name": "Rooms Peer To Peer Minutes",
					"value": "rooms-peer-to-peer-minutes"
				},
				{
					"name": "Shortcodes",
					"value": "shortcodes"
				},
				{
					"name": "Shortcodes Customerowned",
					"value": "shortcodes-customerowned"
				},
				{
					"name": "Shortcodes Mms Enablement",
					"value": "shortcodes-mms-enablement"
				},
				{
					"name": "Shortcodes Mps",
					"value": "shortcodes-mps"
				},
				{
					"name": "Shortcodes Random",
					"value": "shortcodes-random"
				},
				{
					"name": "Shortcodes Uk",
					"value": "shortcodes-uk"
				},
				{
					"name": "Shortcodes Vanity",
					"value": "shortcodes-vanity"
				},
				{
					"name": "Small Group Rooms",
					"value": "small-group-rooms"
				},
				{
					"name": "Small Group Rooms Data Track",
					"value": "small-group-rooms-data-track"
				},
				{
					"name": "Small Group Rooms Participant Minutes",
					"value": "small-group-rooms-participant-minutes"
				},
				{
					"name": "Sms",
					"value": "sms"
				},
				{
					"name": "Sms Inbound",
					"value": "sms-inbound"
				},
				{
					"name": "Sms Inbound Longcode",
					"value": "sms-inbound-longcode"
				},
				{
					"name": "Sms Inbound Shortcode",
					"value": "sms-inbound-shortcode"
				},
				{
					"name": "Sms Messages Carrierfees",
					"value": "sms-messages-carrierfees"
				},
				{
					"name": "Sms Messages Features",
					"value": "sms-messages-features"
				},
				{
					"name": "Sms Messages Features Senderid",
					"value": "sms-messages-features-senderid"
				},
				{
					"name": "Sms Outbound",
					"value": "sms-outbound"
				},
				{
					"name": "Sms Outbound Content Inspection",
					"value": "sms-outbound-content-inspection"
				},
				{
					"name": "Sms Outbound Longcode",
					"value": "sms-outbound-longcode"
				},
				{
					"name": "Sms Outbound Shortcode",
					"value": "sms-outbound-shortcode"
				},
				{
					"name": "Speech Recognition",
					"value": "speech-recognition"
				},
				{
					"name": "Studio Engagements",
					"value": "studio-engagements"
				},
				{
					"name": "Sync",
					"value": "sync"
				},
				{
					"name": "Sync Actions",
					"value": "sync-actions"
				},
				{
					"name": "Sync Endpoint Hours",
					"value": "sync-endpoint-hours"
				},
				{
					"name": "Sync Endpoint Hours Above Daily Cap",
					"value": "sync-endpoint-hours-above-daily-cap"
				},
				{
					"name": "Taskrouter Tasks",
					"value": "taskrouter-tasks"
				},
				{
					"name": "Totalprice",
					"value": "totalprice"
				},
				{
					"name": "Transcriptions",
					"value": "transcriptions"
				},
				{
					"name": "Trunking Cps",
					"value": "trunking-cps"
				},
				{
					"name": "Trunking Emergency Calls",
					"value": "trunking-emergency-calls"
				},
				{
					"name": "Trunking Origination",
					"value": "trunking-origination"
				},
				{
					"name": "Trunking Origination Local",
					"value": "trunking-origination-local"
				},
				{
					"name": "Trunking Origination Mobile",
					"value": "trunking-origination-mobile"
				},
				{
					"name": "Trunking Origination Tollfree",
					"value": "trunking-origination-tollfree"
				},
				{
					"name": "Trunking Recordings",
					"value": "trunking-recordings"
				},
				{
					"name": "Trunking Secure",
					"value": "trunking-secure"
				},
				{
					"name": "Trunking Termination",
					"value": "trunking-termination"
				},
				{
					"name": "Turnmegabytes",
					"value": "turnmegabytes"
				},
				{
					"name": "Turnmegabytes Australia",
					"value": "turnmegabytes-australia"
				},
				{
					"name": "Turnmegabytes Brasil",
					"value": "turnmegabytes-brasil"
				},
				{
					"name": "Turnmegabytes Germany",
					"value": "turnmegabytes-germany"
				},
				{
					"name": "Turnmegabytes India",
					"value": "turnmegabytes-india"
				},
				{
					"name": "Turnmegabytes Ireland",
					"value": "turnmegabytes-ireland"
				},
				{
					"name": "Turnmegabytes Japan",
					"value": "turnmegabytes-japan"
				},
				{
					"name": "Turnmegabytes Singapore",
					"value": "turnmegabytes-singapore"
				},
				{
					"name": "Turnmegabytes Useast",
					"value": "turnmegabytes-useast"
				},
				{
					"name": "Turnmegabytes Uswest",
					"value": "turnmegabytes-uswest"
				},
				{
					"name": "Twilio Interconnect",
					"value": "twilio-interconnect"
				},
				{
					"name": "Verify Push",
					"value": "verify-push"
				},
				{
					"name": "Verify Totp",
					"value": "verify-totp"
				},
				{
					"name": "Verify Whatsapp Conversations Business Initiated",
					"value": "verify-whatsapp-conversations-business-initiated"
				},
				{
					"name": "Video Recordings",
					"value": "video-recordings"
				},
				{
					"name": "Virtual Agent",
					"value": "virtual-agent"
				},
				{
					"name": "Voice Insights",
					"value": "voice-insights"
				},
				{
					"name": "Voice Insights Client Insights On Demand Minute",
					"value": "voice-insights-client-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Ptsn Insights On Demand Minute",
					"value": "voice-insights-ptsn-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Sip Interface Insights On Demand Minute",
					"value": "voice-insights-sip-interface-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Sip Trunking Insights On Demand Minute",
					"value": "voice-insights-sip-trunking-insights-on-demand-minute"
				},
				{
					"name": "Wireless",
					"value": "wireless"
				},
				{
					"name": "Wireless Orders",
					"value": "wireless-orders"
				},
				{
					"name": "Wireless Orders Artwork",
					"value": "wireless-orders-artwork"
				},
				{
					"name": "Wireless Orders Bulk",
					"value": "wireless-orders-bulk"
				},
				{
					"name": "Wireless Orders Esim",
					"value": "wireless-orders-esim"
				},
				{
					"name": "Wireless Orders Starter",
					"value": "wireless-orders-starter"
				},
				{
					"name": "Wireless Usage",
					"value": "wireless-usage"
				},
				{
					"name": "Wireless Usage Commands",
					"value": "wireless-usage-commands"
				},
				{
					"name": "Wireless Usage Commands Africa",
					"value": "wireless-usage-commands-africa"
				},
				{
					"name": "Wireless Usage Commands Asia",
					"value": "wireless-usage-commands-asia"
				},
				{
					"name": "Wireless Usage Commands Centralandsouthamerica",
					"value": "wireless-usage-commands-centralandsouthamerica"
				},
				{
					"name": "Wireless Usage Commands Europe",
					"value": "wireless-usage-commands-europe"
				},
				{
					"name": "Wireless Usage Commands Home",
					"value": "wireless-usage-commands-home"
				},
				{
					"name": "Wireless Usage Commands Northamerica",
					"value": "wireless-usage-commands-northamerica"
				},
				{
					"name": "Wireless Usage Commands Oceania",
					"value": "wireless-usage-commands-oceania"
				},
				{
					"name": "Wireless Usage Commands Roaming",
					"value": "wireless-usage-commands-roaming"
				},
				{
					"name": "Wireless Usage Data",
					"value": "wireless-usage-data"
				},
				{
					"name": "Wireless Usage Data Africa",
					"value": "wireless-usage-data-africa"
				},
				{
					"name": "Wireless Usage Data Asia",
					"value": "wireless-usage-data-asia"
				},
				{
					"name": "Wireless Usage Data Centralandsouthamerica",
					"value": "wireless-usage-data-centralandsouthamerica"
				},
				{
					"name": "Wireless Usage Data Custom Additionalmb",
					"value": "wireless-usage-data-custom-additionalmb"
				},
				{
					"name": "Wireless Usage Data Custom First 5 Mb",
					"value": "wireless-usage-data-custom-first5mb"
				},
				{
					"name": "Wireless Usage Data Domestic Roaming",
					"value": "wireless-usage-data-domestic-roaming"
				},
				{
					"name": "Wireless Usage Data Europe",
					"value": "wireless-usage-data-europe"
				},
				{
					"name": "Wireless Usage Data Individual Additionalgb",
					"value": "wireless-usage-data-individual-additionalgb"
				},
				{
					"name": "Wireless Usage Data Individual Firstgb",
					"value": "wireless-usage-data-individual-firstgb"
				},
				{
					"name": "Wireless Usage Data International Roaming Canada",
					"value": "wireless-usage-data-international-roaming-canada"
				},
				{
					"name": "Wireless Usage Data International Roaming India",
					"value": "wireless-usage-data-international-roaming-india"
				},
				{
					"name": "Wireless Usage Data International Roaming Mexico",
					"value": "wireless-usage-data-international-roaming-mexico"
				},
				{
					"name": "Wireless Usage Data Northamerica",
					"value": "wireless-usage-data-northamerica"
				},
				{
					"name": "Wireless Usage Data Oceania",
					"value": "wireless-usage-data-oceania"
				},
				{
					"name": "Wireless Usage Data Pooled",
					"value": "wireless-usage-data-pooled"
				},
				{
					"name": "Wireless Usage Data Pooled Downlink",
					"value": "wireless-usage-data-pooled-downlink"
				},
				{
					"name": "Wireless Usage Data Pooled Uplink",
					"value": "wireless-usage-data-pooled-uplink"
				},
				{
					"name": "Wireless Usage Mrc",
					"value": "wireless-usage-mrc"
				},
				{
					"name": "Wireless Usage Mrc Custom",
					"value": "wireless-usage-mrc-custom"
				},
				{
					"name": "Wireless Usage Mrc Individual",
					"value": "wireless-usage-mrc-individual"
				},
				{
					"name": "Wireless Usage Mrc Pooled",
					"value": "wireless-usage-mrc-pooled"
				},
				{
					"name": "Wireless Usage Mrc Suspended",
					"value": "wireless-usage-mrc-suspended"
				},
				{
					"name": "Wireless Usage Sms",
					"value": "wireless-usage-sms"
				},
				{
					"name": "Wireless Usage Voice",
					"value": "wireless-usage-voice"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Category",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Yearly"
					]
				}
			}
		},
		{
			"displayName": "Start Date",
			"name": "StartDate",
			"description": "Only include usage that has occurred on or after this date. Specify the date in GMT and format as `YYYY-MM-DD`. You can also specify offsets from the current date, such as: `-30days`, which will set the start date to be 30 days before the current date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StartDate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Yearly"
					]
				}
			}
		},
		{
			"displayName": "End Date",
			"name": "EndDate",
			"description": "Only include usage that occurred on or before this date. Specify the date in GMT and format as `YYYY-MM-DD`.  You can also specify offsets from the current date, such as: `+30days`, which will set the end date to 30 days from the current date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EndDate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Yearly"
					]
				}
			}
		},
		{
			"displayName": "Include Subaccounts",
			"name": "IncludeSubaccounts",
			"description": "Whether to include usage from the master account and all its subaccounts. Can be: `true` (the default) to include usage from the master account and all subaccounts or `false` to retrieve usage from only the specified account.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "IncludeSubaccounts",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Yearly"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Yearly"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Yearly"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Yearly"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Yearly"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Usage/Records/Yesterday.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Yesterday"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the UsageRecord resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Yesterday"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "Category",
			"description": "The [usage category](https://www.twilio.com/docs/usage/api/usage-record#usage-categories) of the UsageRecord resources to read. Only UsageRecord resources in the specified category are retrieved.",
			"default": "a2p-registration-fees",
			"type": "options",
			"options": [
				{
					"name": "A 2 P Registration Fees",
					"value": "a2p-registration-fees"
				},
				{
					"name": "Agent Conference",
					"value": "agent-conference"
				},
				{
					"name": "Amazon Polly",
					"value": "amazon-polly"
				},
				{
					"name": "Answering Machine Detection",
					"value": "answering-machine-detection"
				},
				{
					"name": "Authy Authentications",
					"value": "authy-authentications"
				},
				{
					"name": "Authy Calls Outbound",
					"value": "authy-calls-outbound"
				},
				{
					"name": "Authy Monthly Fees",
					"value": "authy-monthly-fees"
				},
				{
					"name": "Authy Phone Intelligence",
					"value": "authy-phone-intelligence"
				},
				{
					"name": "Authy Phone Verifications",
					"value": "authy-phone-verifications"
				},
				{
					"name": "Authy Sms Outbound",
					"value": "authy-sms-outbound"
				},
				{
					"name": "Call Progess Events",
					"value": "call-progess-events"
				},
				{
					"name": "Calleridlookups",
					"value": "calleridlookups"
				},
				{
					"name": "Calls",
					"value": "calls"
				},
				{
					"name": "Calls Client",
					"value": "calls-client"
				},
				{
					"name": "Calls Globalconference",
					"value": "calls-globalconference"
				},
				{
					"name": "Calls Inbound",
					"value": "calls-inbound"
				},
				{
					"name": "Calls Inbound Local",
					"value": "calls-inbound-local"
				},
				{
					"name": "Calls Inbound Mobile",
					"value": "calls-inbound-mobile"
				},
				{
					"name": "Calls Inbound Tollfree",
					"value": "calls-inbound-tollfree"
				},
				{
					"name": "Calls Outbound",
					"value": "calls-outbound"
				},
				{
					"name": "Calls Pay Verb Transactions",
					"value": "calls-pay-verb-transactions"
				},
				{
					"name": "Calls Recordings",
					"value": "calls-recordings"
				},
				{
					"name": "Calls Sip",
					"value": "calls-sip"
				},
				{
					"name": "Calls Sip Inbound",
					"value": "calls-sip-inbound"
				},
				{
					"name": "Calls Sip Outbound",
					"value": "calls-sip-outbound"
				},
				{
					"name": "Calls Transfers",
					"value": "calls-transfers"
				},
				{
					"name": "Carrier Lookups",
					"value": "carrier-lookups"
				},
				{
					"name": "Conversations",
					"value": "conversations"
				},
				{
					"name": "Conversations Api Requests",
					"value": "conversations-api-requests"
				},
				{
					"name": "Conversations Conversation Events",
					"value": "conversations-conversation-events"
				},
				{
					"name": "Conversations Endpoint Connectivity",
					"value": "conversations-endpoint-connectivity"
				},
				{
					"name": "Conversations Events",
					"value": "conversations-events"
				},
				{
					"name": "Conversations Participant Events",
					"value": "conversations-participant-events"
				},
				{
					"name": "Conversations Participants",
					"value": "conversations-participants"
				},
				{
					"name": "Cps",
					"value": "cps"
				},
				{
					"name": "Flex Usage",
					"value": "flex-usage"
				},
				{
					"name": "Fraud Lookups",
					"value": "fraud-lookups"
				},
				{
					"name": "Group Rooms",
					"value": "group-rooms"
				},
				{
					"name": "Group Rooms Data Track",
					"value": "group-rooms-data-track"
				},
				{
					"name": "Group Rooms Encrypted Media Recorded",
					"value": "group-rooms-encrypted-media-recorded"
				},
				{
					"name": "Group Rooms Media Downloaded",
					"value": "group-rooms-media-downloaded"
				},
				{
					"name": "Group Rooms Media Recorded",
					"value": "group-rooms-media-recorded"
				},
				{
					"name": "Group Rooms Media Routed",
					"value": "group-rooms-media-routed"
				},
				{
					"name": "Group Rooms Media Stored",
					"value": "group-rooms-media-stored"
				},
				{
					"name": "Group Rooms Participant Minutes",
					"value": "group-rooms-participant-minutes"
				},
				{
					"name": "Group Rooms Recorded Minutes",
					"value": "group-rooms-recorded-minutes"
				},
				{
					"name": "Imp V 1 Usage",
					"value": "imp-v1-usage"
				},
				{
					"name": "Lookups",
					"value": "lookups"
				},
				{
					"name": "Marketplace",
					"value": "marketplace"
				},
				{
					"name": "Marketplace Algorithmia Named Entity Recognition",
					"value": "marketplace-algorithmia-named-entity-recognition"
				},
				{
					"name": "Marketplace Cadence Transcription",
					"value": "marketplace-cadence-transcription"
				},
				{
					"name": "Marketplace Cadence Translation",
					"value": "marketplace-cadence-translation"
				},
				{
					"name": "Marketplace Capio Speech To Text",
					"value": "marketplace-capio-speech-to-text"
				},
				{
					"name": "Marketplace Convriza Ababa",
					"value": "marketplace-convriza-ababa"
				},
				{
					"name": "Marketplace Deepgram Phrase Detector",
					"value": "marketplace-deepgram-phrase-detector"
				},
				{
					"name": "Marketplace Digital Segment Business Info",
					"value": "marketplace-digital-segment-business-info"
				},
				{
					"name": "Marketplace Facebook Offline Conversions",
					"value": "marketplace-facebook-offline-conversions"
				},
				{
					"name": "Marketplace Google Speech To Text",
					"value": "marketplace-google-speech-to-text"
				},
				{
					"name": "Marketplace Ibm Watson Message Insights",
					"value": "marketplace-ibm-watson-message-insights"
				},
				{
					"name": "Marketplace Ibm Watson Message Sentiment",
					"value": "marketplace-ibm-watson-message-sentiment"
				},
				{
					"name": "Marketplace Ibm Watson Recording Analysis",
					"value": "marketplace-ibm-watson-recording-analysis"
				},
				{
					"name": "Marketplace Ibm Watson Tone Analyzer",
					"value": "marketplace-ibm-watson-tone-analyzer"
				},
				{
					"name": "Marketplace Icehook Systems Scout",
					"value": "marketplace-icehook-systems-scout"
				},
				{
					"name": "Marketplace Infogroup Dataaxle Bizinfo",
					"value": "marketplace-infogroup-dataaxle-bizinfo"
				},
				{
					"name": "Marketplace Keen Io Contact Center Analytics",
					"value": "marketplace-keen-io-contact-center-analytics"
				},
				{
					"name": "Marketplace Marchex Cleancall",
					"value": "marketplace-marchex-cleancall"
				},
				{
					"name": "Marketplace Marchex Sentiment Analysis For Sms",
					"value": "marketplace-marchex-sentiment-analysis-for-sms"
				},
				{
					"name": "Marketplace Marketplace Nextcaller Social Id",
					"value": "marketplace-marketplace-nextcaller-social-id"
				},
				{
					"name": "Marketplace Mobile Commons Opt Out Classifier",
					"value": "marketplace-mobile-commons-opt-out-classifier"
				},
				{
					"name": "Marketplace Nexiwave Voicemail To Text",
					"value": "marketplace-nexiwave-voicemail-to-text"
				},
				{
					"name": "Marketplace Nextcaller Advanced Caller Identification",
					"value": "marketplace-nextcaller-advanced-caller-identification"
				},
				{
					"name": "Marketplace Nomorobo Spam Score",
					"value": "marketplace-nomorobo-spam-score"
				},
				{
					"name": "Marketplace Payfone Tcpa Compliance",
					"value": "marketplace-payfone-tcpa-compliance"
				},
				{
					"name": "Marketplace Remeeting Automatic Speech Recognition",
					"value": "marketplace-remeeting-automatic-speech-recognition"
				},
				{
					"name": "Marketplace Tcpa Defense Solutions Blacklist Feed",
					"value": "marketplace-tcpa-defense-solutions-blacklist-feed"
				},
				{
					"name": "Marketplace Telo Opencnam",
					"value": "marketplace-telo-opencnam"
				},
				{
					"name": "Marketplace Truecnam True Spam",
					"value": "marketplace-truecnam-true-spam"
				},
				{
					"name": "Marketplace Twilio Caller Name Lookup Us",
					"value": "marketplace-twilio-caller-name-lookup-us"
				},
				{
					"name": "Marketplace Twilio Carrier Information Lookup",
					"value": "marketplace-twilio-carrier-information-lookup"
				},
				{
					"name": "Marketplace Voicebase Pci",
					"value": "marketplace-voicebase-pci"
				},
				{
					"name": "Marketplace Voicebase Transcription",
					"value": "marketplace-voicebase-transcription"
				},
				{
					"name": "Marketplace Voicebase Transcription Custom Vocabulary",
					"value": "marketplace-voicebase-transcription-custom-vocabulary"
				},
				{
					"name": "Marketplace Whitepages Pro Caller Identification",
					"value": "marketplace-whitepages-pro-caller-identification"
				},
				{
					"name": "Marketplace Whitepages Pro Phone Intelligence",
					"value": "marketplace-whitepages-pro-phone-intelligence"
				},
				{
					"name": "Marketplace Whitepages Pro Phone Reputation",
					"value": "marketplace-whitepages-pro-phone-reputation"
				},
				{
					"name": "Marketplace Wolfarm Spoken Results",
					"value": "marketplace-wolfarm-spoken-results"
				},
				{
					"name": "Marketplace Wolfram Short Answer",
					"value": "marketplace-wolfram-short-answer"
				},
				{
					"name": "Marketplace Ytica Contact Center Reporting Analytics",
					"value": "marketplace-ytica-contact-center-reporting-analytics"
				},
				{
					"name": "Mediastorage",
					"value": "mediastorage"
				},
				{
					"name": "Mms",
					"value": "mms"
				},
				{
					"name": "Mms Inbound",
					"value": "mms-inbound"
				},
				{
					"name": "Mms Inbound Longcode",
					"value": "mms-inbound-longcode"
				},
				{
					"name": "Mms Inbound Shortcode",
					"value": "mms-inbound-shortcode"
				},
				{
					"name": "Mms Messages Carrierfees",
					"value": "mms-messages-carrierfees"
				},
				{
					"name": "Mms Outbound",
					"value": "mms-outbound"
				},
				{
					"name": "Mms Outbound Longcode",
					"value": "mms-outbound-longcode"
				},
				{
					"name": "Mms Outbound Shortcode",
					"value": "mms-outbound-shortcode"
				},
				{
					"name": "Monitor Reads",
					"value": "monitor-reads"
				},
				{
					"name": "Monitor Storage",
					"value": "monitor-storage"
				},
				{
					"name": "Monitor Writes",
					"value": "monitor-writes"
				},
				{
					"name": "Notify",
					"value": "notify"
				},
				{
					"name": "Notify Actions Attempts",
					"value": "notify-actions-attempts"
				},
				{
					"name": "Notify Channels",
					"value": "notify-channels"
				},
				{
					"name": "Number Format Lookups",
					"value": "number-format-lookups"
				},
				{
					"name": "Pchat",
					"value": "pchat"
				},
				{
					"name": "Pchat Users",
					"value": "pchat-users"
				},
				{
					"name": "Peer To Peer Rooms Participant Minutes",
					"value": "peer-to-peer-rooms-participant-minutes"
				},
				{
					"name": "Pfax",
					"value": "pfax"
				},
				{
					"name": "Pfax Minutes",
					"value": "pfax-minutes"
				},
				{
					"name": "Pfax Minutes Inbound",
					"value": "pfax-minutes-inbound"
				},
				{
					"name": "Pfax Minutes Outbound",
					"value": "pfax-minutes-outbound"
				},
				{
					"name": "Pfax Pages",
					"value": "pfax-pages"
				},
				{
					"name": "Phonenumbers",
					"value": "phonenumbers"
				},
				{
					"name": "Phonenumbers Cps",
					"value": "phonenumbers-cps"
				},
				{
					"name": "Phonenumbers Emergency",
					"value": "phonenumbers-emergency"
				},
				{
					"name": "Phonenumbers Local",
					"value": "phonenumbers-local"
				},
				{
					"name": "Phonenumbers Mobile",
					"value": "phonenumbers-mobile"
				},
				{
					"name": "Phonenumbers Setups",
					"value": "phonenumbers-setups"
				},
				{
					"name": "Phonenumbers Tollfree",
					"value": "phonenumbers-tollfree"
				},
				{
					"name": "Premiumsupport",
					"value": "premiumsupport"
				},
				{
					"name": "Proxy",
					"value": "proxy"
				},
				{
					"name": "Proxy Active Sessions",
					"value": "proxy-active-sessions"
				},
				{
					"name": "Pstnconnectivity",
					"value": "pstnconnectivity"
				},
				{
					"name": "Pv",
					"value": "pv"
				},
				{
					"name": "Pv Composition Media Downloaded",
					"value": "pv-composition-media-downloaded"
				},
				{
					"name": "Pv Composition Media Encrypted",
					"value": "pv-composition-media-encrypted"
				},
				{
					"name": "Pv Composition Media Stored",
					"value": "pv-composition-media-stored"
				},
				{
					"name": "Pv Composition Minutes",
					"value": "pv-composition-minutes"
				},
				{
					"name": "Pv Recording Compositions",
					"value": "pv-recording-compositions"
				},
				{
					"name": "Pv Room Participants",
					"value": "pv-room-participants"
				},
				{
					"name": "Pv Room Participants Au 1",
					"value": "pv-room-participants-au1"
				},
				{
					"name": "Pv Room Participants Br 1",
					"value": "pv-room-participants-br1"
				},
				{
					"name": "Pv Room Participants Ie 1",
					"value": "pv-room-participants-ie1"
				},
				{
					"name": "Pv Room Participants Jp 1",
					"value": "pv-room-participants-jp1"
				},
				{
					"name": "Pv Room Participants Sg 1",
					"value": "pv-room-participants-sg1"
				},
				{
					"name": "Pv Room Participants Us 1",
					"value": "pv-room-participants-us1"
				},
				{
					"name": "Pv Room Participants Us 2",
					"value": "pv-room-participants-us2"
				},
				{
					"name": "Pv Rooms",
					"value": "pv-rooms"
				},
				{
					"name": "Pv Sip Endpoint Registrations",
					"value": "pv-sip-endpoint-registrations"
				},
				{
					"name": "Recordings",
					"value": "recordings"
				},
				{
					"name": "Recordingstorage",
					"value": "recordingstorage"
				},
				{
					"name": "Rooms Group Bandwidth",
					"value": "rooms-group-bandwidth"
				},
				{
					"name": "Rooms Group Minutes",
					"value": "rooms-group-minutes"
				},
				{
					"name": "Rooms Peer To Peer Minutes",
					"value": "rooms-peer-to-peer-minutes"
				},
				{
					"name": "Shortcodes",
					"value": "shortcodes"
				},
				{
					"name": "Shortcodes Customerowned",
					"value": "shortcodes-customerowned"
				},
				{
					"name": "Shortcodes Mms Enablement",
					"value": "shortcodes-mms-enablement"
				},
				{
					"name": "Shortcodes Mps",
					"value": "shortcodes-mps"
				},
				{
					"name": "Shortcodes Random",
					"value": "shortcodes-random"
				},
				{
					"name": "Shortcodes Uk",
					"value": "shortcodes-uk"
				},
				{
					"name": "Shortcodes Vanity",
					"value": "shortcodes-vanity"
				},
				{
					"name": "Small Group Rooms",
					"value": "small-group-rooms"
				},
				{
					"name": "Small Group Rooms Data Track",
					"value": "small-group-rooms-data-track"
				},
				{
					"name": "Small Group Rooms Participant Minutes",
					"value": "small-group-rooms-participant-minutes"
				},
				{
					"name": "Sms",
					"value": "sms"
				},
				{
					"name": "Sms Inbound",
					"value": "sms-inbound"
				},
				{
					"name": "Sms Inbound Longcode",
					"value": "sms-inbound-longcode"
				},
				{
					"name": "Sms Inbound Shortcode",
					"value": "sms-inbound-shortcode"
				},
				{
					"name": "Sms Messages Carrierfees",
					"value": "sms-messages-carrierfees"
				},
				{
					"name": "Sms Messages Features",
					"value": "sms-messages-features"
				},
				{
					"name": "Sms Messages Features Senderid",
					"value": "sms-messages-features-senderid"
				},
				{
					"name": "Sms Outbound",
					"value": "sms-outbound"
				},
				{
					"name": "Sms Outbound Content Inspection",
					"value": "sms-outbound-content-inspection"
				},
				{
					"name": "Sms Outbound Longcode",
					"value": "sms-outbound-longcode"
				},
				{
					"name": "Sms Outbound Shortcode",
					"value": "sms-outbound-shortcode"
				},
				{
					"name": "Speech Recognition",
					"value": "speech-recognition"
				},
				{
					"name": "Studio Engagements",
					"value": "studio-engagements"
				},
				{
					"name": "Sync",
					"value": "sync"
				},
				{
					"name": "Sync Actions",
					"value": "sync-actions"
				},
				{
					"name": "Sync Endpoint Hours",
					"value": "sync-endpoint-hours"
				},
				{
					"name": "Sync Endpoint Hours Above Daily Cap",
					"value": "sync-endpoint-hours-above-daily-cap"
				},
				{
					"name": "Taskrouter Tasks",
					"value": "taskrouter-tasks"
				},
				{
					"name": "Totalprice",
					"value": "totalprice"
				},
				{
					"name": "Transcriptions",
					"value": "transcriptions"
				},
				{
					"name": "Trunking Cps",
					"value": "trunking-cps"
				},
				{
					"name": "Trunking Emergency Calls",
					"value": "trunking-emergency-calls"
				},
				{
					"name": "Trunking Origination",
					"value": "trunking-origination"
				},
				{
					"name": "Trunking Origination Local",
					"value": "trunking-origination-local"
				},
				{
					"name": "Trunking Origination Mobile",
					"value": "trunking-origination-mobile"
				},
				{
					"name": "Trunking Origination Tollfree",
					"value": "trunking-origination-tollfree"
				},
				{
					"name": "Trunking Recordings",
					"value": "trunking-recordings"
				},
				{
					"name": "Trunking Secure",
					"value": "trunking-secure"
				},
				{
					"name": "Trunking Termination",
					"value": "trunking-termination"
				},
				{
					"name": "Turnmegabytes",
					"value": "turnmegabytes"
				},
				{
					"name": "Turnmegabytes Australia",
					"value": "turnmegabytes-australia"
				},
				{
					"name": "Turnmegabytes Brasil",
					"value": "turnmegabytes-brasil"
				},
				{
					"name": "Turnmegabytes Germany",
					"value": "turnmegabytes-germany"
				},
				{
					"name": "Turnmegabytes India",
					"value": "turnmegabytes-india"
				},
				{
					"name": "Turnmegabytes Ireland",
					"value": "turnmegabytes-ireland"
				},
				{
					"name": "Turnmegabytes Japan",
					"value": "turnmegabytes-japan"
				},
				{
					"name": "Turnmegabytes Singapore",
					"value": "turnmegabytes-singapore"
				},
				{
					"name": "Turnmegabytes Useast",
					"value": "turnmegabytes-useast"
				},
				{
					"name": "Turnmegabytes Uswest",
					"value": "turnmegabytes-uswest"
				},
				{
					"name": "Twilio Interconnect",
					"value": "twilio-interconnect"
				},
				{
					"name": "Verify Push",
					"value": "verify-push"
				},
				{
					"name": "Verify Totp",
					"value": "verify-totp"
				},
				{
					"name": "Verify Whatsapp Conversations Business Initiated",
					"value": "verify-whatsapp-conversations-business-initiated"
				},
				{
					"name": "Video Recordings",
					"value": "video-recordings"
				},
				{
					"name": "Virtual Agent",
					"value": "virtual-agent"
				},
				{
					"name": "Voice Insights",
					"value": "voice-insights"
				},
				{
					"name": "Voice Insights Client Insights On Demand Minute",
					"value": "voice-insights-client-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Ptsn Insights On Demand Minute",
					"value": "voice-insights-ptsn-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Sip Interface Insights On Demand Minute",
					"value": "voice-insights-sip-interface-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Sip Trunking Insights On Demand Minute",
					"value": "voice-insights-sip-trunking-insights-on-demand-minute"
				},
				{
					"name": "Wireless",
					"value": "wireless"
				},
				{
					"name": "Wireless Orders",
					"value": "wireless-orders"
				},
				{
					"name": "Wireless Orders Artwork",
					"value": "wireless-orders-artwork"
				},
				{
					"name": "Wireless Orders Bulk",
					"value": "wireless-orders-bulk"
				},
				{
					"name": "Wireless Orders Esim",
					"value": "wireless-orders-esim"
				},
				{
					"name": "Wireless Orders Starter",
					"value": "wireless-orders-starter"
				},
				{
					"name": "Wireless Usage",
					"value": "wireless-usage"
				},
				{
					"name": "Wireless Usage Commands",
					"value": "wireless-usage-commands"
				},
				{
					"name": "Wireless Usage Commands Africa",
					"value": "wireless-usage-commands-africa"
				},
				{
					"name": "Wireless Usage Commands Asia",
					"value": "wireless-usage-commands-asia"
				},
				{
					"name": "Wireless Usage Commands Centralandsouthamerica",
					"value": "wireless-usage-commands-centralandsouthamerica"
				},
				{
					"name": "Wireless Usage Commands Europe",
					"value": "wireless-usage-commands-europe"
				},
				{
					"name": "Wireless Usage Commands Home",
					"value": "wireless-usage-commands-home"
				},
				{
					"name": "Wireless Usage Commands Northamerica",
					"value": "wireless-usage-commands-northamerica"
				},
				{
					"name": "Wireless Usage Commands Oceania",
					"value": "wireless-usage-commands-oceania"
				},
				{
					"name": "Wireless Usage Commands Roaming",
					"value": "wireless-usage-commands-roaming"
				},
				{
					"name": "Wireless Usage Data",
					"value": "wireless-usage-data"
				},
				{
					"name": "Wireless Usage Data Africa",
					"value": "wireless-usage-data-africa"
				},
				{
					"name": "Wireless Usage Data Asia",
					"value": "wireless-usage-data-asia"
				},
				{
					"name": "Wireless Usage Data Centralandsouthamerica",
					"value": "wireless-usage-data-centralandsouthamerica"
				},
				{
					"name": "Wireless Usage Data Custom Additionalmb",
					"value": "wireless-usage-data-custom-additionalmb"
				},
				{
					"name": "Wireless Usage Data Custom First 5 Mb",
					"value": "wireless-usage-data-custom-first5mb"
				},
				{
					"name": "Wireless Usage Data Domestic Roaming",
					"value": "wireless-usage-data-domestic-roaming"
				},
				{
					"name": "Wireless Usage Data Europe",
					"value": "wireless-usage-data-europe"
				},
				{
					"name": "Wireless Usage Data Individual Additionalgb",
					"value": "wireless-usage-data-individual-additionalgb"
				},
				{
					"name": "Wireless Usage Data Individual Firstgb",
					"value": "wireless-usage-data-individual-firstgb"
				},
				{
					"name": "Wireless Usage Data International Roaming Canada",
					"value": "wireless-usage-data-international-roaming-canada"
				},
				{
					"name": "Wireless Usage Data International Roaming India",
					"value": "wireless-usage-data-international-roaming-india"
				},
				{
					"name": "Wireless Usage Data International Roaming Mexico",
					"value": "wireless-usage-data-international-roaming-mexico"
				},
				{
					"name": "Wireless Usage Data Northamerica",
					"value": "wireless-usage-data-northamerica"
				},
				{
					"name": "Wireless Usage Data Oceania",
					"value": "wireless-usage-data-oceania"
				},
				{
					"name": "Wireless Usage Data Pooled",
					"value": "wireless-usage-data-pooled"
				},
				{
					"name": "Wireless Usage Data Pooled Downlink",
					"value": "wireless-usage-data-pooled-downlink"
				},
				{
					"name": "Wireless Usage Data Pooled Uplink",
					"value": "wireless-usage-data-pooled-uplink"
				},
				{
					"name": "Wireless Usage Mrc",
					"value": "wireless-usage-mrc"
				},
				{
					"name": "Wireless Usage Mrc Custom",
					"value": "wireless-usage-mrc-custom"
				},
				{
					"name": "Wireless Usage Mrc Individual",
					"value": "wireless-usage-mrc-individual"
				},
				{
					"name": "Wireless Usage Mrc Pooled",
					"value": "wireless-usage-mrc-pooled"
				},
				{
					"name": "Wireless Usage Mrc Suspended",
					"value": "wireless-usage-mrc-suspended"
				},
				{
					"name": "Wireless Usage Sms",
					"value": "wireless-usage-sms"
				},
				{
					"name": "Wireless Usage Voice",
					"value": "wireless-usage-voice"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Category",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Yesterday"
					]
				}
			}
		},
		{
			"displayName": "Start Date",
			"name": "StartDate",
			"description": "Only include usage that has occurred on or after this date. Specify the date in GMT and format as `YYYY-MM-DD`. You can also specify offsets from the current date, such as: `-30days`, which will set the start date to be 30 days before the current date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StartDate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Yesterday"
					]
				}
			}
		},
		{
			"displayName": "End Date",
			"name": "EndDate",
			"description": "Only include usage that occurred on or before this date. Specify the date in GMT and format as `YYYY-MM-DD`.  You can also specify offsets from the current date, such as: `+30days`, which will set the end date to 30 days from the current date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EndDate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Yesterday"
					]
				}
			}
		},
		{
			"displayName": "Include Subaccounts",
			"name": "IncludeSubaccounts",
			"description": "Whether to include usage from the master account and all its subaccounts. Can be: `true` (the default) to include usage from the master account and all subaccounts or `false` to retrieve usage from only the specified account.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "IncludeSubaccounts",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Yesterday"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Yesterday"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Yesterday"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Yesterday"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Record Yesterday"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Usage/Triggers.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Trigger"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the UsageTrigger resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Trigger"
					]
				}
			}
		},
		{
			"displayName": "Recurring",
			"name": "Recurring",
			"description": "The frequency of recurring UsageTriggers to read. Can be: `daily`, `monthly`, or `yearly` to read recurring UsageTriggers. An empty value or a value of `alltime` reads non-recurring UsageTriggers.",
			"default": "daily",
			"type": "options",
			"options": [
				{
					"name": "Daily",
					"value": "daily"
				},
				{
					"name": "Monthly",
					"value": "monthly"
				},
				{
					"name": "Yearly",
					"value": "yearly"
				},
				{
					"name": "Alltime",
					"value": "alltime"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Recurring",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Trigger"
					]
				}
			}
		},
		{
			"displayName": "Trigger By",
			"name": "TriggerBy",
			"description": "The trigger field of the UsageTriggers to read.  Can be: `count`, `usage`, or `price` as described in the [UsageRecords documentation](https://www.twilio.com/docs/usage/api/usage-record#usage-count-price).",
			"default": "count",
			"type": "options",
			"options": [
				{
					"name": "Count",
					"value": "count"
				},
				{
					"name": "Usage",
					"value": "usage"
				},
				{
					"name": "Price",
					"value": "price"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "TriggerBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Trigger"
					]
				}
			}
		},
		{
			"displayName": "Usage Category",
			"name": "UsageCategory",
			"description": "The usage category of the UsageTriggers to read. Must be a supported [usage categories](https://www.twilio.com/docs/usage/api/usage-record#usage-categories).",
			"default": "a2p-registration-fees",
			"type": "options",
			"options": [
				{
					"name": "A 2 P Registration Fees",
					"value": "a2p-registration-fees"
				},
				{
					"name": "Agent Conference",
					"value": "agent-conference"
				},
				{
					"name": "Amazon Polly",
					"value": "amazon-polly"
				},
				{
					"name": "Answering Machine Detection",
					"value": "answering-machine-detection"
				},
				{
					"name": "Authy Authentications",
					"value": "authy-authentications"
				},
				{
					"name": "Authy Calls Outbound",
					"value": "authy-calls-outbound"
				},
				{
					"name": "Authy Monthly Fees",
					"value": "authy-monthly-fees"
				},
				{
					"name": "Authy Phone Intelligence",
					"value": "authy-phone-intelligence"
				},
				{
					"name": "Authy Phone Verifications",
					"value": "authy-phone-verifications"
				},
				{
					"name": "Authy Sms Outbound",
					"value": "authy-sms-outbound"
				},
				{
					"name": "Call Progess Events",
					"value": "call-progess-events"
				},
				{
					"name": "Calleridlookups",
					"value": "calleridlookups"
				},
				{
					"name": "Calls",
					"value": "calls"
				},
				{
					"name": "Calls Client",
					"value": "calls-client"
				},
				{
					"name": "Calls Globalconference",
					"value": "calls-globalconference"
				},
				{
					"name": "Calls Inbound",
					"value": "calls-inbound"
				},
				{
					"name": "Calls Inbound Local",
					"value": "calls-inbound-local"
				},
				{
					"name": "Calls Inbound Mobile",
					"value": "calls-inbound-mobile"
				},
				{
					"name": "Calls Inbound Tollfree",
					"value": "calls-inbound-tollfree"
				},
				{
					"name": "Calls Outbound",
					"value": "calls-outbound"
				},
				{
					"name": "Calls Pay Verb Transactions",
					"value": "calls-pay-verb-transactions"
				},
				{
					"name": "Calls Recordings",
					"value": "calls-recordings"
				},
				{
					"name": "Calls Sip",
					"value": "calls-sip"
				},
				{
					"name": "Calls Sip Inbound",
					"value": "calls-sip-inbound"
				},
				{
					"name": "Calls Sip Outbound",
					"value": "calls-sip-outbound"
				},
				{
					"name": "Calls Transfers",
					"value": "calls-transfers"
				},
				{
					"name": "Carrier Lookups",
					"value": "carrier-lookups"
				},
				{
					"name": "Conversations",
					"value": "conversations"
				},
				{
					"name": "Conversations Api Requests",
					"value": "conversations-api-requests"
				},
				{
					"name": "Conversations Conversation Events",
					"value": "conversations-conversation-events"
				},
				{
					"name": "Conversations Endpoint Connectivity",
					"value": "conversations-endpoint-connectivity"
				},
				{
					"name": "Conversations Events",
					"value": "conversations-events"
				},
				{
					"name": "Conversations Participant Events",
					"value": "conversations-participant-events"
				},
				{
					"name": "Conversations Participants",
					"value": "conversations-participants"
				},
				{
					"name": "Cps",
					"value": "cps"
				},
				{
					"name": "Flex Usage",
					"value": "flex-usage"
				},
				{
					"name": "Fraud Lookups",
					"value": "fraud-lookups"
				},
				{
					"name": "Group Rooms",
					"value": "group-rooms"
				},
				{
					"name": "Group Rooms Data Track",
					"value": "group-rooms-data-track"
				},
				{
					"name": "Group Rooms Encrypted Media Recorded",
					"value": "group-rooms-encrypted-media-recorded"
				},
				{
					"name": "Group Rooms Media Downloaded",
					"value": "group-rooms-media-downloaded"
				},
				{
					"name": "Group Rooms Media Recorded",
					"value": "group-rooms-media-recorded"
				},
				{
					"name": "Group Rooms Media Routed",
					"value": "group-rooms-media-routed"
				},
				{
					"name": "Group Rooms Media Stored",
					"value": "group-rooms-media-stored"
				},
				{
					"name": "Group Rooms Participant Minutes",
					"value": "group-rooms-participant-minutes"
				},
				{
					"name": "Group Rooms Recorded Minutes",
					"value": "group-rooms-recorded-minutes"
				},
				{
					"name": "Imp V 1 Usage",
					"value": "imp-v1-usage"
				},
				{
					"name": "Lookups",
					"value": "lookups"
				},
				{
					"name": "Marketplace",
					"value": "marketplace"
				},
				{
					"name": "Marketplace Algorithmia Named Entity Recognition",
					"value": "marketplace-algorithmia-named-entity-recognition"
				},
				{
					"name": "Marketplace Cadence Transcription",
					"value": "marketplace-cadence-transcription"
				},
				{
					"name": "Marketplace Cadence Translation",
					"value": "marketplace-cadence-translation"
				},
				{
					"name": "Marketplace Capio Speech To Text",
					"value": "marketplace-capio-speech-to-text"
				},
				{
					"name": "Marketplace Convriza Ababa",
					"value": "marketplace-convriza-ababa"
				},
				{
					"name": "Marketplace Deepgram Phrase Detector",
					"value": "marketplace-deepgram-phrase-detector"
				},
				{
					"name": "Marketplace Digital Segment Business Info",
					"value": "marketplace-digital-segment-business-info"
				},
				{
					"name": "Marketplace Facebook Offline Conversions",
					"value": "marketplace-facebook-offline-conversions"
				},
				{
					"name": "Marketplace Google Speech To Text",
					"value": "marketplace-google-speech-to-text"
				},
				{
					"name": "Marketplace Ibm Watson Message Insights",
					"value": "marketplace-ibm-watson-message-insights"
				},
				{
					"name": "Marketplace Ibm Watson Message Sentiment",
					"value": "marketplace-ibm-watson-message-sentiment"
				},
				{
					"name": "Marketplace Ibm Watson Recording Analysis",
					"value": "marketplace-ibm-watson-recording-analysis"
				},
				{
					"name": "Marketplace Ibm Watson Tone Analyzer",
					"value": "marketplace-ibm-watson-tone-analyzer"
				},
				{
					"name": "Marketplace Icehook Systems Scout",
					"value": "marketplace-icehook-systems-scout"
				},
				{
					"name": "Marketplace Infogroup Dataaxle Bizinfo",
					"value": "marketplace-infogroup-dataaxle-bizinfo"
				},
				{
					"name": "Marketplace Keen Io Contact Center Analytics",
					"value": "marketplace-keen-io-contact-center-analytics"
				},
				{
					"name": "Marketplace Marchex Cleancall",
					"value": "marketplace-marchex-cleancall"
				},
				{
					"name": "Marketplace Marchex Sentiment Analysis For Sms",
					"value": "marketplace-marchex-sentiment-analysis-for-sms"
				},
				{
					"name": "Marketplace Marketplace Nextcaller Social Id",
					"value": "marketplace-marketplace-nextcaller-social-id"
				},
				{
					"name": "Marketplace Mobile Commons Opt Out Classifier",
					"value": "marketplace-mobile-commons-opt-out-classifier"
				},
				{
					"name": "Marketplace Nexiwave Voicemail To Text",
					"value": "marketplace-nexiwave-voicemail-to-text"
				},
				{
					"name": "Marketplace Nextcaller Advanced Caller Identification",
					"value": "marketplace-nextcaller-advanced-caller-identification"
				},
				{
					"name": "Marketplace Nomorobo Spam Score",
					"value": "marketplace-nomorobo-spam-score"
				},
				{
					"name": "Marketplace Payfone Tcpa Compliance",
					"value": "marketplace-payfone-tcpa-compliance"
				},
				{
					"name": "Marketplace Remeeting Automatic Speech Recognition",
					"value": "marketplace-remeeting-automatic-speech-recognition"
				},
				{
					"name": "Marketplace Tcpa Defense Solutions Blacklist Feed",
					"value": "marketplace-tcpa-defense-solutions-blacklist-feed"
				},
				{
					"name": "Marketplace Telo Opencnam",
					"value": "marketplace-telo-opencnam"
				},
				{
					"name": "Marketplace Truecnam True Spam",
					"value": "marketplace-truecnam-true-spam"
				},
				{
					"name": "Marketplace Twilio Caller Name Lookup Us",
					"value": "marketplace-twilio-caller-name-lookup-us"
				},
				{
					"name": "Marketplace Twilio Carrier Information Lookup",
					"value": "marketplace-twilio-carrier-information-lookup"
				},
				{
					"name": "Marketplace Voicebase Pci",
					"value": "marketplace-voicebase-pci"
				},
				{
					"name": "Marketplace Voicebase Transcription",
					"value": "marketplace-voicebase-transcription"
				},
				{
					"name": "Marketplace Voicebase Transcription Custom Vocabulary",
					"value": "marketplace-voicebase-transcription-custom-vocabulary"
				},
				{
					"name": "Marketplace Whitepages Pro Caller Identification",
					"value": "marketplace-whitepages-pro-caller-identification"
				},
				{
					"name": "Marketplace Whitepages Pro Phone Intelligence",
					"value": "marketplace-whitepages-pro-phone-intelligence"
				},
				{
					"name": "Marketplace Whitepages Pro Phone Reputation",
					"value": "marketplace-whitepages-pro-phone-reputation"
				},
				{
					"name": "Marketplace Wolfarm Spoken Results",
					"value": "marketplace-wolfarm-spoken-results"
				},
				{
					"name": "Marketplace Wolfram Short Answer",
					"value": "marketplace-wolfram-short-answer"
				},
				{
					"name": "Marketplace Ytica Contact Center Reporting Analytics",
					"value": "marketplace-ytica-contact-center-reporting-analytics"
				},
				{
					"name": "Mediastorage",
					"value": "mediastorage"
				},
				{
					"name": "Mms",
					"value": "mms"
				},
				{
					"name": "Mms Inbound",
					"value": "mms-inbound"
				},
				{
					"name": "Mms Inbound Longcode",
					"value": "mms-inbound-longcode"
				},
				{
					"name": "Mms Inbound Shortcode",
					"value": "mms-inbound-shortcode"
				},
				{
					"name": "Mms Messages Carrierfees",
					"value": "mms-messages-carrierfees"
				},
				{
					"name": "Mms Outbound",
					"value": "mms-outbound"
				},
				{
					"name": "Mms Outbound Longcode",
					"value": "mms-outbound-longcode"
				},
				{
					"name": "Mms Outbound Shortcode",
					"value": "mms-outbound-shortcode"
				},
				{
					"name": "Monitor Reads",
					"value": "monitor-reads"
				},
				{
					"name": "Monitor Storage",
					"value": "monitor-storage"
				},
				{
					"name": "Monitor Writes",
					"value": "monitor-writes"
				},
				{
					"name": "Notify",
					"value": "notify"
				},
				{
					"name": "Notify Actions Attempts",
					"value": "notify-actions-attempts"
				},
				{
					"name": "Notify Channels",
					"value": "notify-channels"
				},
				{
					"name": "Number Format Lookups",
					"value": "number-format-lookups"
				},
				{
					"name": "Pchat",
					"value": "pchat"
				},
				{
					"name": "Pchat Users",
					"value": "pchat-users"
				},
				{
					"name": "Peer To Peer Rooms Participant Minutes",
					"value": "peer-to-peer-rooms-participant-minutes"
				},
				{
					"name": "Pfax",
					"value": "pfax"
				},
				{
					"name": "Pfax Minutes",
					"value": "pfax-minutes"
				},
				{
					"name": "Pfax Minutes Inbound",
					"value": "pfax-minutes-inbound"
				},
				{
					"name": "Pfax Minutes Outbound",
					"value": "pfax-minutes-outbound"
				},
				{
					"name": "Pfax Pages",
					"value": "pfax-pages"
				},
				{
					"name": "Phonenumbers",
					"value": "phonenumbers"
				},
				{
					"name": "Phonenumbers Cps",
					"value": "phonenumbers-cps"
				},
				{
					"name": "Phonenumbers Emergency",
					"value": "phonenumbers-emergency"
				},
				{
					"name": "Phonenumbers Local",
					"value": "phonenumbers-local"
				},
				{
					"name": "Phonenumbers Mobile",
					"value": "phonenumbers-mobile"
				},
				{
					"name": "Phonenumbers Setups",
					"value": "phonenumbers-setups"
				},
				{
					"name": "Phonenumbers Tollfree",
					"value": "phonenumbers-tollfree"
				},
				{
					"name": "Premiumsupport",
					"value": "premiumsupport"
				},
				{
					"name": "Proxy",
					"value": "proxy"
				},
				{
					"name": "Proxy Active Sessions",
					"value": "proxy-active-sessions"
				},
				{
					"name": "Pstnconnectivity",
					"value": "pstnconnectivity"
				},
				{
					"name": "Pv",
					"value": "pv"
				},
				{
					"name": "Pv Composition Media Downloaded",
					"value": "pv-composition-media-downloaded"
				},
				{
					"name": "Pv Composition Media Encrypted",
					"value": "pv-composition-media-encrypted"
				},
				{
					"name": "Pv Composition Media Stored",
					"value": "pv-composition-media-stored"
				},
				{
					"name": "Pv Composition Minutes",
					"value": "pv-composition-minutes"
				},
				{
					"name": "Pv Recording Compositions",
					"value": "pv-recording-compositions"
				},
				{
					"name": "Pv Room Participants",
					"value": "pv-room-participants"
				},
				{
					"name": "Pv Room Participants Au 1",
					"value": "pv-room-participants-au1"
				},
				{
					"name": "Pv Room Participants Br 1",
					"value": "pv-room-participants-br1"
				},
				{
					"name": "Pv Room Participants Ie 1",
					"value": "pv-room-participants-ie1"
				},
				{
					"name": "Pv Room Participants Jp 1",
					"value": "pv-room-participants-jp1"
				},
				{
					"name": "Pv Room Participants Sg 1",
					"value": "pv-room-participants-sg1"
				},
				{
					"name": "Pv Room Participants Us 1",
					"value": "pv-room-participants-us1"
				},
				{
					"name": "Pv Room Participants Us 2",
					"value": "pv-room-participants-us2"
				},
				{
					"name": "Pv Rooms",
					"value": "pv-rooms"
				},
				{
					"name": "Pv Sip Endpoint Registrations",
					"value": "pv-sip-endpoint-registrations"
				},
				{
					"name": "Recordings",
					"value": "recordings"
				},
				{
					"name": "Recordingstorage",
					"value": "recordingstorage"
				},
				{
					"name": "Rooms Group Bandwidth",
					"value": "rooms-group-bandwidth"
				},
				{
					"name": "Rooms Group Minutes",
					"value": "rooms-group-minutes"
				},
				{
					"name": "Rooms Peer To Peer Minutes",
					"value": "rooms-peer-to-peer-minutes"
				},
				{
					"name": "Shortcodes",
					"value": "shortcodes"
				},
				{
					"name": "Shortcodes Customerowned",
					"value": "shortcodes-customerowned"
				},
				{
					"name": "Shortcodes Mms Enablement",
					"value": "shortcodes-mms-enablement"
				},
				{
					"name": "Shortcodes Mps",
					"value": "shortcodes-mps"
				},
				{
					"name": "Shortcodes Random",
					"value": "shortcodes-random"
				},
				{
					"name": "Shortcodes Uk",
					"value": "shortcodes-uk"
				},
				{
					"name": "Shortcodes Vanity",
					"value": "shortcodes-vanity"
				},
				{
					"name": "Small Group Rooms",
					"value": "small-group-rooms"
				},
				{
					"name": "Small Group Rooms Data Track",
					"value": "small-group-rooms-data-track"
				},
				{
					"name": "Small Group Rooms Participant Minutes",
					"value": "small-group-rooms-participant-minutes"
				},
				{
					"name": "Sms",
					"value": "sms"
				},
				{
					"name": "Sms Inbound",
					"value": "sms-inbound"
				},
				{
					"name": "Sms Inbound Longcode",
					"value": "sms-inbound-longcode"
				},
				{
					"name": "Sms Inbound Shortcode",
					"value": "sms-inbound-shortcode"
				},
				{
					"name": "Sms Messages Carrierfees",
					"value": "sms-messages-carrierfees"
				},
				{
					"name": "Sms Messages Features",
					"value": "sms-messages-features"
				},
				{
					"name": "Sms Messages Features Senderid",
					"value": "sms-messages-features-senderid"
				},
				{
					"name": "Sms Outbound",
					"value": "sms-outbound"
				},
				{
					"name": "Sms Outbound Content Inspection",
					"value": "sms-outbound-content-inspection"
				},
				{
					"name": "Sms Outbound Longcode",
					"value": "sms-outbound-longcode"
				},
				{
					"name": "Sms Outbound Shortcode",
					"value": "sms-outbound-shortcode"
				},
				{
					"name": "Speech Recognition",
					"value": "speech-recognition"
				},
				{
					"name": "Studio Engagements",
					"value": "studio-engagements"
				},
				{
					"name": "Sync",
					"value": "sync"
				},
				{
					"name": "Sync Actions",
					"value": "sync-actions"
				},
				{
					"name": "Sync Endpoint Hours",
					"value": "sync-endpoint-hours"
				},
				{
					"name": "Sync Endpoint Hours Above Daily Cap",
					"value": "sync-endpoint-hours-above-daily-cap"
				},
				{
					"name": "Taskrouter Tasks",
					"value": "taskrouter-tasks"
				},
				{
					"name": "Totalprice",
					"value": "totalprice"
				},
				{
					"name": "Transcriptions",
					"value": "transcriptions"
				},
				{
					"name": "Trunking Cps",
					"value": "trunking-cps"
				},
				{
					"name": "Trunking Emergency Calls",
					"value": "trunking-emergency-calls"
				},
				{
					"name": "Trunking Origination",
					"value": "trunking-origination"
				},
				{
					"name": "Trunking Origination Local",
					"value": "trunking-origination-local"
				},
				{
					"name": "Trunking Origination Mobile",
					"value": "trunking-origination-mobile"
				},
				{
					"name": "Trunking Origination Tollfree",
					"value": "trunking-origination-tollfree"
				},
				{
					"name": "Trunking Recordings",
					"value": "trunking-recordings"
				},
				{
					"name": "Trunking Secure",
					"value": "trunking-secure"
				},
				{
					"name": "Trunking Termination",
					"value": "trunking-termination"
				},
				{
					"name": "Turnmegabytes",
					"value": "turnmegabytes"
				},
				{
					"name": "Turnmegabytes Australia",
					"value": "turnmegabytes-australia"
				},
				{
					"name": "Turnmegabytes Brasil",
					"value": "turnmegabytes-brasil"
				},
				{
					"name": "Turnmegabytes Germany",
					"value": "turnmegabytes-germany"
				},
				{
					"name": "Turnmegabytes India",
					"value": "turnmegabytes-india"
				},
				{
					"name": "Turnmegabytes Ireland",
					"value": "turnmegabytes-ireland"
				},
				{
					"name": "Turnmegabytes Japan",
					"value": "turnmegabytes-japan"
				},
				{
					"name": "Turnmegabytes Singapore",
					"value": "turnmegabytes-singapore"
				},
				{
					"name": "Turnmegabytes Useast",
					"value": "turnmegabytes-useast"
				},
				{
					"name": "Turnmegabytes Uswest",
					"value": "turnmegabytes-uswest"
				},
				{
					"name": "Twilio Interconnect",
					"value": "twilio-interconnect"
				},
				{
					"name": "Verify Push",
					"value": "verify-push"
				},
				{
					"name": "Verify Totp",
					"value": "verify-totp"
				},
				{
					"name": "Verify Whatsapp Conversations Business Initiated",
					"value": "verify-whatsapp-conversations-business-initiated"
				},
				{
					"name": "Video Recordings",
					"value": "video-recordings"
				},
				{
					"name": "Virtual Agent",
					"value": "virtual-agent"
				},
				{
					"name": "Voice Insights",
					"value": "voice-insights"
				},
				{
					"name": "Voice Insights Client Insights On Demand Minute",
					"value": "voice-insights-client-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Ptsn Insights On Demand Minute",
					"value": "voice-insights-ptsn-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Sip Interface Insights On Demand Minute",
					"value": "voice-insights-sip-interface-insights-on-demand-minute"
				},
				{
					"name": "Voice Insights Sip Trunking Insights On Demand Minute",
					"value": "voice-insights-sip-trunking-insights-on-demand-minute"
				},
				{
					"name": "Wireless",
					"value": "wireless"
				},
				{
					"name": "Wireless Orders",
					"value": "wireless-orders"
				},
				{
					"name": "Wireless Orders Artwork",
					"value": "wireless-orders-artwork"
				},
				{
					"name": "Wireless Orders Bulk",
					"value": "wireless-orders-bulk"
				},
				{
					"name": "Wireless Orders Esim",
					"value": "wireless-orders-esim"
				},
				{
					"name": "Wireless Orders Starter",
					"value": "wireless-orders-starter"
				},
				{
					"name": "Wireless Usage",
					"value": "wireless-usage"
				},
				{
					"name": "Wireless Usage Commands",
					"value": "wireless-usage-commands"
				},
				{
					"name": "Wireless Usage Commands Africa",
					"value": "wireless-usage-commands-africa"
				},
				{
					"name": "Wireless Usage Commands Asia",
					"value": "wireless-usage-commands-asia"
				},
				{
					"name": "Wireless Usage Commands Centralandsouthamerica",
					"value": "wireless-usage-commands-centralandsouthamerica"
				},
				{
					"name": "Wireless Usage Commands Europe",
					"value": "wireless-usage-commands-europe"
				},
				{
					"name": "Wireless Usage Commands Home",
					"value": "wireless-usage-commands-home"
				},
				{
					"name": "Wireless Usage Commands Northamerica",
					"value": "wireless-usage-commands-northamerica"
				},
				{
					"name": "Wireless Usage Commands Oceania",
					"value": "wireless-usage-commands-oceania"
				},
				{
					"name": "Wireless Usage Commands Roaming",
					"value": "wireless-usage-commands-roaming"
				},
				{
					"name": "Wireless Usage Data",
					"value": "wireless-usage-data"
				},
				{
					"name": "Wireless Usage Data Africa",
					"value": "wireless-usage-data-africa"
				},
				{
					"name": "Wireless Usage Data Asia",
					"value": "wireless-usage-data-asia"
				},
				{
					"name": "Wireless Usage Data Centralandsouthamerica",
					"value": "wireless-usage-data-centralandsouthamerica"
				},
				{
					"name": "Wireless Usage Data Custom Additionalmb",
					"value": "wireless-usage-data-custom-additionalmb"
				},
				{
					"name": "Wireless Usage Data Custom First 5 Mb",
					"value": "wireless-usage-data-custom-first5mb"
				},
				{
					"name": "Wireless Usage Data Domestic Roaming",
					"value": "wireless-usage-data-domestic-roaming"
				},
				{
					"name": "Wireless Usage Data Europe",
					"value": "wireless-usage-data-europe"
				},
				{
					"name": "Wireless Usage Data Individual Additionalgb",
					"value": "wireless-usage-data-individual-additionalgb"
				},
				{
					"name": "Wireless Usage Data Individual Firstgb",
					"value": "wireless-usage-data-individual-firstgb"
				},
				{
					"name": "Wireless Usage Data International Roaming Canada",
					"value": "wireless-usage-data-international-roaming-canada"
				},
				{
					"name": "Wireless Usage Data International Roaming India",
					"value": "wireless-usage-data-international-roaming-india"
				},
				{
					"name": "Wireless Usage Data International Roaming Mexico",
					"value": "wireless-usage-data-international-roaming-mexico"
				},
				{
					"name": "Wireless Usage Data Northamerica",
					"value": "wireless-usage-data-northamerica"
				},
				{
					"name": "Wireless Usage Data Oceania",
					"value": "wireless-usage-data-oceania"
				},
				{
					"name": "Wireless Usage Data Pooled",
					"value": "wireless-usage-data-pooled"
				},
				{
					"name": "Wireless Usage Data Pooled Downlink",
					"value": "wireless-usage-data-pooled-downlink"
				},
				{
					"name": "Wireless Usage Data Pooled Uplink",
					"value": "wireless-usage-data-pooled-uplink"
				},
				{
					"name": "Wireless Usage Mrc",
					"value": "wireless-usage-mrc"
				},
				{
					"name": "Wireless Usage Mrc Custom",
					"value": "wireless-usage-mrc-custom"
				},
				{
					"name": "Wireless Usage Mrc Individual",
					"value": "wireless-usage-mrc-individual"
				},
				{
					"name": "Wireless Usage Mrc Pooled",
					"value": "wireless-usage-mrc-pooled"
				},
				{
					"name": "Wireless Usage Mrc Suspended",
					"value": "wireless-usage-mrc-suspended"
				},
				{
					"name": "Wireless Usage Sms",
					"value": "wireless-usage-sms"
				},
				{
					"name": "Wireless Usage Voice",
					"value": "wireless-usage-voice"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "UsageCategory",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Trigger"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Trigger"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Trigger"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Trigger"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Usage Trigger"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Usage/Triggers.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Usage Trigger"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that will create the resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Usage Trigger"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Usage/Triggers.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Usage Trigger"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Usage Trigger"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2010-04-01/Accounts/{AccountSid}/Usage/Triggers/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Usage Trigger"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the UsageTrigger resources to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Usage Trigger"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the UsageTrigger resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Usage Trigger"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Usage Trigger"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{AccountSid}/Usage/Triggers/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Usage Trigger"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the UsageTrigger resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Usage Trigger"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the UsageTrigger resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Usage Trigger"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Usage Trigger"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Usage/Triggers/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Usage Trigger"
					]
				}
			}
		},
		{
			"displayName": "Account Sid",
			"name": "AccountSid",
			"required": true,
			"description": "The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the UsageTrigger resources to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Usage Trigger"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Twilio-provided string that uniquely identifies the UsageTrigger resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Usage Trigger"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{AccountSid}/Usage/Triggers/{Sid}.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Usage Trigger"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Usage Trigger"
					]
				}
			}
		},
		{
			"displayName": "GET /2010-04-01/Accounts/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Account"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Account Sid that uniquely identifies the account to fetch",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Account"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Account"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{Sid}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Account"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The Account Sid that uniquely identifies the account to update",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Account"
					]
				}
			}
		},
		{
			"displayName": "POST /2010-04-01/Accounts/{Sid}.json<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Account"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Account"
					]
				}
			}
		},
];
