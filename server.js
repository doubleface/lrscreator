const express = require('express')
const { randomUUID } = require('crypto')
// Using native fetch (Node.js 18+)

const app = express()
const PORT = process.env.PORT || 3001

// In-memory storage for learning traces
let learningTracesQueue = []

// Extract templates from the original file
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

// Middleware
app.use(express.json())
app.use(express.static('public'))

// Function to generate random values within ranges
function randomBetween(min, max) {
  return Math.random() * (max - min) + min
}

// Function to generate random UUIDs for different fields
function generateRandomSessionId() {
  return randomUUID()
}

// Function to randomize a template while keeping the structure
function randomizeTemplate(template) {
  const randomized = JSON.parse(JSON.stringify(template)) // Deep clone

  // Update timestamp to current time
  randomized.timestamp = new Date().toISOString()

  // Generate new UUIDs where appropriate
  if (randomized.context?.extensions?.['https://w3id.org/xapi/video/extensions/session-id']) {
    randomized.context.extensions['https://w3id.org/xapi/video/extensions/session-id'] = generateRandomSessionId()
  }

  if (randomized.actor?.account?.name) {
    randomized.actor.account.name = randomUUID()
  }

  if (randomized.object?.id) {
    randomized.object.id = `uuid://${randomUUID()}`
  }

  if (randomized.object?.definition?.name?.['en-US']) {
    const originalName = randomized.object.definition.name['en-US']
    const prefix = originalName.split('-')[0] // Keep FUN prefix
    randomized.object.definition.name['en-US'] = `${prefix}-${randomUUID()}`
  }

  // Randomize numeric values with realistic ranges
  if (randomized.context?.extensions) {
    const ext = randomized.context.extensions

    if (ext['https://w3id.org/xapi/video/extensions/length']) {
      ext['https://w3id.org/xapi/video/extensions/length'] = Math.floor(randomBetween(100, 1200))
    }

    if (ext['https://w3id.org/xapi/video/extensions/completion-threshold']) {
      ext['https://w3id.org/xapi/video/extensions/completion-threshold'] = randomBetween(0.5, 1.0)
    }

    if (ext['https://w3id.org/xapi/video/extensions/volume']) {
      ext['https://w3id.org/xapi/video/extensions/volume'] = randomBetween(0.1, 1.0)
    }
  }

  if (randomized.result?.extensions) {
    const resExt = randomized.result.extensions

    if (resExt['https://w3id.org/xapi/video/extensions/time']) {
      resExt['https://w3id.org/xapi/video/extensions/time'] = randomBetween(10, 500)
    }

    if (resExt['https://w3id.org/xapi/video/extensions/progress']) {
      resExt['https://w3id.org/xapi/video/extensions/progress'] = randomBetween(0.1, 1.0)
    }

    if (resExt['https://w3id.org/xapi/video/extensions/time-from']) {
      resExt['https://w3id.org/xapi/video/extensions/time-from'] = randomBetween(10, 400)
    }

    if (resExt['https://w3id.org/xapi/video/extensions/time-to']) {
      const timeFrom = resExt['https://w3id.org/xapi/video/extensions/time-from'] || 100
      resExt['https://w3id.org/xapi/video/extensions/time-to'] = timeFrom + randomBetween(1, 50)
    }

    // Generate random played segments
    if (resExt['https://w3id.org/xapi/video/extensions/played-segments']) {
      const segments = []
      const numSegments = Math.floor(randomBetween(1, 4))
      let currentTime = 0

      for (let i = 0; i < numSegments; i++) {
        const start = currentTime + randomBetween(0, 10)
        const end = start + randomBetween(5, 50)
        segments.push(`${start.toFixed(3)}[.]${end.toFixed(3)}`)
        currentTime = end + randomBetween(0, 5)
      }

      resExt['https://w3id.org/xapi/video/extensions/played-segments'] = segments.join('[,]')
    }
  }

  return randomized
}

// Route to serve the main HTML page
app.get('/', (req, res) => {
  const verbs = templates.map(template => ({
    id: template.verb.id,
    display: template.verb.display['en-US']
  }))

  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>xAPI Verb Sender</title>
        <style>
            body {
                font-family: Arial, sans-serif;
                max-width: 800px;
                margin: 0 auto;
                padding: 20px;
                background-color: #f5f5f5;
            }
            .container {
                background: white;
                padding: 30px;
                border-radius: 8px;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            }
            h1 {
                color: #333;
                text-align: center;
                margin-bottom: 30px;
            }
            .verb-buttons {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 15px;
                margin-bottom: 30px;
            }
            .verb-button {
                background: #007bff;
                color: white;
                border: none;
                padding: 15px 20px;
                border-radius: 5px;
                cursor: pointer;
                font-size: 16px;
                transition: background-color 0.3s;
                text-transform: capitalize;
            }
            .verb-button:hover {
                background: #0056b3;
            }
            .verb-button:disabled {
                background: #ccc;
                cursor: not-allowed;
            }
            .response-area {
                margin-top: 20px;
                padding: 20px;
                border: 1px solid #ddd;
                border-radius: 5px;
                background: #f8f9fa;
                min-height: 100px;
            }
            .response-title {
                font-weight: bold;
                margin-bottom: 10px;
                color: #555;
            }
            .loading {
                color: #666;
                font-style: italic;
            }
            .success {
                color: #28a745;
            }
            .error {
                color: #dc3545;
            }
            .json-response {
                background: #f1f1f1;
                padding: 10px;
                border-radius: 3px;
                font-family: monospace;
                font-size: 12px;
                white-space: pre-wrap;
                word-break: break-all;
                max-height: 300px;
                overflow-y: auto;
            }
            .queue-section {
                margin: 30px 0;
                padding: 20px;
                border: 1px solid #ddd;
                border-radius: 5px;
                background: #f9f9f9;
            }
            .queue-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 15px;
                flex-wrap: wrap;
                gap: 10px;
            }
            .queue-header h3 {
                margin: 0;
                color: #333;
            }
            .refresh-button, .clear-button {
                padding: 8px 15px;
                border: none;
                border-radius: 3px;
                cursor: pointer;
                font-size: 14px;
            }
            .refresh-button {
                background: #28a745;
                color: white;
            }
            .refresh-button:hover {
                background: #218838;
            }
            .clear-button {
                background: #dc3545;
                color: white;
            }
            .clear-button:hover {
                background: #c82333;
            }
            .queue-list {
                max-height: 400px;
                overflow-y: auto;
                background: white;
                border: 1px solid #ddd;
                border-radius: 3px;
                padding: 10px;
            }
            .queue-item {
                padding: 10px;
                border-bottom: 1px solid #eee;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            .queue-item:last-child {
                border-bottom: none;
            }
            .queue-item-info {
                flex: 1;
            }
            .queue-item-verb {
                font-weight: bold;
                color: #007bff;
                text-transform: capitalize;
            }
            .queue-item-time {
                font-size: 12px;
                color: #666;
            }
            .queue-item-actor {
                font-size: 11px;
                color: #999;
                font-family: monospace;
            }
        </style>
    </head>
    <body>
                <div class="container">
            <h1>xAPI Verb Sender</h1>
            <p>Click on a verb button to add a randomized xAPI statement to the queue. The traces will be sent when <strong>GET /data/export</strong> is called.</p>

            <div class="verb-buttons">
                ${verbs.map(verb => `
                    <button class="verb-button" onclick="addToQueue('${verb.id}')">
                        Add ${verb.display}
                    </button>
                `).join('')}
            </div>

            <div class="queue-section">
                <div class="queue-header">
                    <h3>Learning Traces Queue (<span id="queue-count">0</span>)</h3>
                    <button class="refresh-button" onclick="refreshQueue()">Refresh</button>
                    <button class="clear-button" onclick="clearQueue()">Clear Queue</button>
                </div>
                <div id="queue-content" class="queue-list">
                    No traces in queue yet...
                </div>
            </div>

            <div class="response-area">
                <div class="response-title">Last Action:</div>
                <div id="response-content">Click a button to add traces to the queue...</div>
            </div>
        </div>

                <script>
            // Load queue data on page load
            window.addEventListener('load', refreshQueue);

            async function addToQueue(verbId) {
                const responseContent = document.getElementById('response-content');
                const buttons = document.querySelectorAll('.verb-button');

                // Disable all buttons during request
                buttons.forEach(btn => btn.disabled = true);
                responseContent.innerHTML = '<div class="loading">Adding to queue...</div>';

                try {
                    const response = await fetch('/send-verb', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ verbId })
                    });

                    const result = await response.json();

                    if (response.ok) {
                        responseContent.innerHTML = \`
                            <div class="success">✓ Added to queue!</div>
                            <div style="margin-top: 10px;">
                                <strong>Verb:</strong> \${result.addedTrace.verb}<br>
                                <strong>Timestamp:</strong> \${result.addedTrace.timestamp}<br>
                                <strong>Queue Size:</strong> \${result.queueSize}
                            </div>
                        \`;
                        // Refresh queue display
                        await refreshQueue();
                    } else {
                        responseContent.innerHTML = \`
                            <div class="error">✗ Error occurred</div>
                            <div class="json-response">\${JSON.stringify(result, null, 2)}</div>
                        \`;
                    }
                } catch (error) {
                    responseContent.innerHTML = \`
                        <div class="error">✗ Network error: \${error.message}</div>
                    \`;
                } finally {
                    // Re-enable all buttons
                    buttons.forEach(btn => btn.disabled = false);
                }
            }

            async function refreshQueue() {
                const queueContent = document.getElementById('queue-content');
                const queueCount = document.getElementById('queue-count');

                try {
                    const response = await fetch('/queue');
                    const data = await response.json();

                    queueCount.textContent = data.queue_size;

                    if (data.queue_size === 0) {
                        queueContent.innerHTML = 'No traces in queue yet...';
                    } else {
                        queueContent.innerHTML = data.traces.map(trace => \`
                            <div class="queue-item">
                                <div class="queue-item-info">
                                    <div class="queue-item-verb">\${trace.verb}</div>
                                    <div class="queue-item-time">\${new Date(trace.timestamp).toLocaleString()}</div>
                                    <div class="queue-item-actor">Actor: \${trace.actor}</div>
                                </div>
                            </div>
                        \`).join('');
                    }
                } catch (error) {
                    queueContent.innerHTML = \`<div class="error">Error loading queue: \${error.message}</div>\`;
                }
            }

            async function clearQueue() {
                if (!confirm('Are you sure you want to clear all traces from the queue?')) {
                    return;
                }

                const responseContent = document.getElementById('response-content');

                try {
                    // Call the export endpoint to clear the queue
                    const response = await fetch('/data/export');
                    const result = await response.json();

                    responseContent.innerHTML = \`
                        <div class="success">✓ Queue cleared!</div>
                        <div style="margin-top: 10px;">
                            <strong>Exported traces:</strong> \${result.exported_count}<br>
                            <strong>Timestamp:</strong> \${result.timestamp}
                        </div>
                    \`;

                    // Refresh queue display
                    await refreshQueue();
                } catch (error) {
                    responseContent.innerHTML = \`
                        <div class="error">✗ Error clearing queue: \${error.message}</div>
                    \`;
                }
            }
        </script>
    </body>
    </html>
  `)
})

// Route to handle verb adding to queue
app.post('/send-verb', (req, res) => {
  try {
    const { verbId } = req.body

    // Find the template for the requested verb
    const template = templates.find(t => t.verb.id === verbId)

    if (!template) {
      return res.status(400).json({ error: 'Verb not found' })
    }

    // Generate randomized data based on the template
    const randomizedData = randomizeTemplate(template)

    // Add to the learning traces queue
    learningTracesQueue.push(randomizedData)

    res.json({
      status: 'success',
      message: 'Learning trace added to queue',
      timestamp: new Date().toISOString(),
      queueSize: learningTracesQueue.length,
      addedTrace: {
        verb: randomizedData.verb.display['en-US'],
        timestamp: randomizedData.timestamp
      }
    })

  } catch (error) {
    console.error('Error adding verb to queue:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: error.message,
      timestamp: new Date().toISOString()
    })
  }
})

// Route to export learning traces (GET) - responds to /data/export* with any suffix
app.get('/data/export/:suffix', (req, res) => {
  try {
    // Get all traces from the queue
    const traces = [...learningTracesQueue]

    // Clear the queue after export
    learningTracesQueue = []

    res.json({
      data: traces,
      exported_count: traces.length,
      timestamp: new Date().toISOString(),
      endpoint: req.path, // Include the actual endpoint called for debugging
      suffix: req.params.suffix // Include the suffix for debugging
    })

    console.log(`Exported ${traces.length} learning traces via ${req.path}`)
  } catch (error) {
    console.error('Error exporting traces:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: error.message,
      timestamp: new Date().toISOString()
    })
  }
})

// Also keep the original route for /data/export without suffix
app.get('/data/export', (req, res) => {
  try {
    // Get all traces from the queue
    const traces = [...learningTracesQueue]

    // Clear the queue after export
    learningTracesQueue = []

    res.json({
      data: traces,
      exported_count: traces.length,
      timestamp: new Date().toISOString(),
      endpoint: req.path // Include the actual endpoint called for debugging
    })

    console.log(`Exported ${traces.length} learning traces via ${req.path}`)
  } catch (error) {
    console.error('Error exporting traces:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: error.message,
      timestamp: new Date().toISOString()
    })
  }
})

// Route to view current queue status
app.get('/queue', (req, res) => {
  res.json({
    queue_size: learningTracesQueue.length,
    traces: learningTracesQueue.map((trace, index) => ({
      index,
      verb: trace.verb.display['en-US'],
      timestamp: trace.timestamp,
      actor: trace.actor.account.name
    }))
  })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
  console.log('Available verbs:')
  templates.forEach((template, index) => {
    console.log(`  ${index + 1}. ${template.verb.display['en-US']} (${template.verb.id})`)
  })
})
