import { createClient } from '@supabase/supabase-js'

const [userId] = process.argv.slice(2)
const supabaseUrl = process.env.SUPABASE_URL
const secretKey = process.env.SUPABASE_SECRET_KEY

if (!userId || !supabaseUrl || !secretKey) {
  console.error(
    'Usage: set SUPABASE_URL and SUPABASE_SECRET_KEY, then run: node scripts/grant-admin.mjs <USER_UID>',
  )
  process.exit(1)
}

const supabase = createClient(supabaseUrl, secretKey, {
  auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
})

const { data: { user }, error: getError } = await supabase.auth.admin.getUserById(userId)
if (getError) {
  console.error(`Could not find the Supabase Auth user: ${getError.message}`)
  process.exit(1)
}

const { error: updateError } = await supabase.auth.admin.updateUserById(userId, {
  app_metadata: { ...user.app_metadata, role: 'admin' },
})

if (updateError) {
  console.error(`Could not grant admin access: ${updateError.message}`)
  process.exit(1)
}

console.log(`Admin role assigned to ${user.email ?? userId}. Sign out and sign in again.`)
