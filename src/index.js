const { Q } = require('cozy-client')
const CozyClient = require('cozy-client').default
const { BaseKonnector, log } = require('cozy-konnector-libs')
const { randomUUID } = require('crypto')

const templates = [
  {
    verb: {
      id: 'http://adlnet.gov/expapi/verbs/completed',
      display: {
        'en-US': 'completed'
      }
    },
    context: {
      extensions: {
        'https://w3id.org/xapi/video/extensions/length': 264,
        'https://w3id.org/xapi/video/extensions/session-id':
          '3cdd2f4c-b6b7-5c23-be66-e805dae7ab85',
        'https://w3id.org/xapi/video/extensions/completion-threshold': 0.81
      },
      contextActivities: {
        category: [
          {
            id: 'https://w3id.org/xapi/video'
          }
        ],
        parent: [
          {
            id: 'course-v1:FUN-MOOC+00002+session01',
            objectType: 'Activity',
            definition: {
              type: 'http://adlnet.gov/expapi/activities/course'
            }
          }
        ]
      }
    },
    result: {
      extensions: {
        'https://w3id.org/xapi/video/extensions/time': 229.681,
        'https://w3id.org/xapi/video/extensions/progress': 1,
        'https://w3id.org/xapi/video/extensions/played-segments': '0[.]229.681'
      }
    },
    actor: {
      objectType: 'Agent',
      account: {
        name: '99064de9-9c97-480f-985b-1b1eb2cf963f',
        homePage: 'http://fun-mooc.fr'
      }
    },
    object: {
      definition: {
        type: 'https://w3id.org/xapi/video/activity-type/video',
        name: {
          'en-US': 'FUN-f1bdf5a4-8b9e-582b-aa22-2d7e3a6e4343'
        }
      },
      id: 'uuid://7d4f3c70-1e79-4243-9b7d-166076ce8bfb',
      objectType: 'Activity'
    },
    timestamp: '2021-11-27T12:58:54.118454+00:00'
  },
  {
    verb: {
      id: 'https://w3id.org/xapi/video/verbs/paused',
      display: {
        'en-US': 'paused'
      }
    },
    context: {
      extensions: {
        'https://w3id.org/xapi/video/extensions/completion-threshold': 0.941,
        'https://w3id.org/xapi/video/extensions/length': 579,
        'https://w3id.org/xapi/video/extensions/session-id':
          'ce900892-4d1e-5c7e-8723-649bb8636d91'
      },
      contextActivities: {
        category: [
          {
            id: 'https://w3id.org/xapi/video'
          }
        ],
        parent: [
          {
            id: 'course-v1:FUN-MOOC+00001+session01',
            objectType: 'Activity',
            definition: {
              type: 'http://adlnet.gov/expapi/activities/course'
            }
          }
        ]
      }
    },
    result: {
      extensions: {
        'https://w3id.org/xapi/video/extensions/time': 84.712,
        'https://w3id.org/xapi/video/extensions/played-segments':
          '0[.]3.687[,]3.891[.]21.369[,]21.409[.]84.712',
        'https://w3id.org/xapi/video/extensions/progress': 0.146
      }
    },
    actor: {
      objectType: 'Agent',
      account: {
        name: 'ee267d8a-828b-480a-9727-87db80532730',
        homePage: 'http://fun-mooc.fr'
      }
    },
    object: {
      definition: {
        type: 'https://w3id.org/xapi/video/activity-type/video',
        name: {
          'en-US': 'FUN-30f27181-fc6a-5e5c-b1cf-54f9121d098e'
        }
      },
      id: 'uuid://e151ee65-7a72-478c-ac57-8a02f19e748b',
      objectType: 'Activity'
    },
    timestamp: '2021-11-25T17:03:27.651109+00:00'
  },
  {
    verb: {
      id: 'https://w3id.org/xapi/video/verbs/played',
      display: {
        'en-US': 'played'
      }
    },
    context: {
      extensions: {
        'https://w3id.org/xapi/video/extensions/session-id':
          '5196e18f-dfb6-5cad-8f85-b301a1c7c87a'
      },
      contextActivities: {
        category: [
          {
            id: 'https://w3id.org/xapi/video'
          }
        ],
        parent: [
          {
            id: 'course-v1:FUN-MOOC+00002+session01',
            objectType: 'Activity',
            definition: {
              type: 'http://adlnet.gov/expapi/activities/course'
            }
          }
        ]
      }
    },
    result: {
      extensions: {
        'https://w3id.org/xapi/video/extensions/time': 37.493
      }
    },
    actor: {
      objectType: 'Agent',
      account: {
        name: 'b42534e2-c629-42a1-8e76-d6d7665d01ac',
        homePage: 'http://fun-mooc.fr'
      }
    },
    object: {
      definition: {
        type: 'https://w3id.org/xapi/video/activity-type/video',
        name: {
          'en-US': 'FUN-58237c61-5c3a-5507-af31-1f1a5f78ef13'
        }
      },
      id: 'uuid://541dab6b-50ae-4444-b230-494f0621f132',
      objectType: 'Activity'
    },
    timestamp: '2021-11-26T09:57:42.616378+00:00'
  },
  {
    verb: {
      id: 'https://w3id.org/xapi/video/verbs/seeked',
      display: {
        'en-US': 'seeked'
      }
    },
    context: {
      extensions: {
        'https://w3id.org/xapi/video/extensions/session-id':
          '008bbb63-76fa-533e-80dc-862b4edaf562'
      },
      contextActivities: {
        category: [
          {
            id: 'https://w3id.org/xapi/video'
          }
        ],
        parent: [
          {
            id: 'course-v1:FUN-MOOC+00002+session01',
            objectType: 'Activity',
            definition: {
              type: 'http://adlnet.gov/expapi/activities/course'
            }
          }
        ]
      }
    },
    result: {
      extensions: {
        'https://w3id.org/xapi/video/extensions/time-from': 553.218,
        'https://w3id.org/xapi/video/extensions/time-to': 554.423,
        'https://w3id.org/xapi/video/extensions/length': 586,
        'https://w3id.org/xapi/video/extensions/progress': 1,
        'https://w3id.org/xapi/video/extensions/played-segments':
          '0[.]585.76[,]554.423'
      }
    },
    actor: {
      objectType: 'Agent',
      account: {
        name: '1dce9e84-2959-44d6-a396-d5ec4f271954',
        homePage: 'http://fun-mooc.fr'
      }
    },
    object: {
      definition: {
        type: 'https://w3id.org/xapi/video/activity-type/video',
        name: {
          'en-US': 'FUN-987c476d-800b-5283-b64e-333bee40ae1c'
        }
      },
      id: 'uuid://dd38149d-956a-483d-8975-c1506de1e1a9',
      objectType: 'Activity'
    },
    timestamp: '2021-11-27T15:09:28.726912+00:00'
  },
  {
    verb: {
      id: 'http://adlnet.gov/expapi/verbs/initialized',
      display: {
        'en-US': 'initialized'
      }
    },
    context: {
      extensions: {
        'https://w3id.org/xapi/video/extensions/session-id':
          '83c41330-413d-52d0-9d7a-cfcca5833c65',
        'https://w3id.org/xapi/video/extensions/cc-subtitle-enabled': false,
        'https://w3id.org/xapi/video/extensions/full-screen': false,
        'https://w3id.org/xapi/video/extensions/length': 903,
        'https://w3id.org/xapi/video/extensions/speed': '1x',
        'https://w3id.org/xapi/video/extensions/volume': 1,
        'https://w3id.org/xapi/video/extensions/completion-threshold': 0.95
      },
      contextActivities: {
        category: [
          {
            id: 'https://w3id.org/xapi/video'
          }
        ],
        parent: [
          {
            id: 'course-v1:FUN-MOOC+00002+session01',
            objectType: 'Activity',
            definition: {
              type: 'http://adlnet.gov/expapi/activities/course'
            }
          }
        ]
      }
    },
    actor: {
      objectType: 'Agent',
      account: {
        name: '44798514-3b62-4e1a-a37a-192060470eef',
        homePage: 'http://fun-mooc.fr'
      }
    },
    object: {
      definition: {
        type: 'https://w3id.org/xapi/video/activity-type/video',
        name: {
          'en-US': 'FUN-7fc3c18d-29fa-5b34-95d0-682fd3acd675'
        }
      },
      id: 'uuid://0aecfa93-cef3-45ae-b7f5-a603e9e45f50',
      objectType: 'Activity'
    },
    timestamp: '2021-11-28T09:30:06.189667+00:00'
  }
]

module.exports = new BaseKonnector(start)

async function start() {
  const RECORDS_NUMBER = 100
  const client = CozyClient.fromEnv()
  const webhookUrl = await findWebhookUrl(client)
  if (!webhookUrl) {
    throw new Error('Webhook URL not found')
  }

  // Generate RECORDS_NUMBER records with random dates and UUIDs
  const records = Array.from({ length: RECORDS_NUMBER }, () => {
    const template = getRandomTemplate(templates)
    return {
      id: randomUUID(),
      ...template,
      timestamp: getRandomDateLastSixMonths()
    }
  })

  log('info', `Generated ${records.length} records`)

  // Send records to webhook
  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ data: records })
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    log('info', 'Successfully sent records to webhook')
  } catch (error) {
    log('error', `Failed to send records to webhook: ${error.message}`)
    throw error
  }

  throw new Error('normal exit')
}

// Function to get a random date within the last 6 months
function getRandomDateLastSixMonths() {
  const now = new Date()
  const sixMonthsAgo = new Date()
  sixMonthsAgo.setMonth(now.getMonth() - 6)

  return new Date(
    sixMonthsAgo.getTime() +
      Math.random() * (now.getTime() - sixMonthsAgo.getTime())
  ).toISOString()
}

// Function to get a random template from data
function getRandomTemplate(templates) {
  return templates[Math.floor(Math.random() * templates.length)]
}

async function findWebhookUrl(client) {
  const { data: triggers } = await client.query(
    Q('io.cozy.triggers').where({
      worker: 'service',
      type: '@webhook'
    })
  )
  const trigger = triggers.find(
    t =>
      t.message.name === 'learningRecordsReceiver' &&
      t.message.slug === 'dataviewer'
  )

  return trigger?.links?.webhook
}
