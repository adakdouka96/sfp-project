import { NextResponse } from 'next/server'
import { MongoClient } from 'mongodb'
import { v4 as uuidv4 } from 'uuid'

const uri = process.env.MONGO_URL
const dbName = process.env.DB_NAME || 'solter_db'

let client
let clientPromise

if (!global._mongoClientPromise) {
  client = new MongoClient(uri)
  global._mongoClientPromise = client.connect()
}
clientPromise = global._mongoClientPromise

async function getDb() {
  const c = await clientPromise
  return c.db(dbName)
}

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  }
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders() })
}

export async function GET(request, { params }) {
  try {
    const pathArr = params?.path || []
    const route = pathArr.join('/')

    if (route === '' || route === 'health') {
      return NextResponse.json({ status: 'ok', service: 'Solter API', time: new Date().toISOString() }, { headers: corsHeaders() })
    }

    if (route === 'contacts') {
      const db = await getDb()
      const contacts = await db.collection('contacts').find({}).sort({ createdAt: -1 }).limit(100).toArray()
      return NextResponse.json({ contacts }, { headers: corsHeaders() })
    }

    return NextResponse.json({ error: 'Not found' }, { status: 404, headers: corsHeaders() })
  } catch (e) {
    console.error('GET error', e)
    return NextResponse.json({ error: e.message }, { status: 500, headers: corsHeaders() })
  }
}

export async function POST(request, { params }) {
  try {
    const pathArr = params?.path || []
    const route = pathArr.join('/')
    const body = await request.json()

    if (route === 'contact') {
      const { name, phone, email, service, message } = body || {}
      if (!name || !phone) {
        return NextResponse.json({ error: 'Name und Telefon sind erforderlich.' }, { status: 400, headers: corsHeaders() })
      }
      const db = await getDb()
      const doc = {
        id: uuidv4(),
        name: String(name).slice(0, 200),
        phone: String(phone).slice(0, 50),
        email: String(email || '').slice(0, 200),
        service: String(service || '').slice(0, 100),
        message: String(message || '').slice(0, 2000),
        createdAt: new Date().toISOString(),
        status: 'new',
      }
      await db.collection('contacts').insertOne(doc)
      return NextResponse.json({ success: true, id: doc.id }, { headers: corsHeaders() })
    }

    return NextResponse.json({ error: 'Not found' }, { status: 404, headers: corsHeaders() })
  } catch (e) {
    console.error('POST error', e)
    return NextResponse.json({ error: e.message }, { status: 500, headers: corsHeaders() })
  }
}
