"""
Entry point : index.handler   (set the handler to "index.handler")
Runtime     : Python 3.12

Prints the incoming event to the log and returns it.
"""

import json


def handler(event, context):
    print(json.dumps(event, default=str))
    return event
