import path from 'node:path'
import fs from 'fs-extra'
import crypto from 'node:crypto'

// Define a reliable path for our error log inside node_modules/.cache
const errorFilePath = path.resolve(process.cwd(), 'node_modules', '.cache', 'error-checker.json')

// Ensure the cache directory exists on startup
fs.ensureDirSync(path.dirname(errorFilePath))

// Grace period in milliseconds (3 seconds)
const GRACE_PERIOD_MS = 3000

/**
 * Generate a hash for an error to use for deduplication
 */
function generateErrorHash(error: Omit<ErrorRecord, 'hash' | 'timestamp' | 'expiresAt'>): string {
  const content = `${error.type}:${error.message}`
  return crypto.createHash('md5').update(content).digest('hex').substring(0, 8)
}

// A helper type for our error objects
interface ErrorRecord {
  type: 'build' | 'runtime'
  message: string
  stack?: string
  timestamp: string
  expiresAt?: string  // When this error should be removed
  hash?: string       // For deduplication
}

// Export the type for use in other files
export type { ErrorRecord }

/**
 * Atomically writes an empty array to the error file.
 */
export function clearErrorLog() {
  try {
    fs.writeJsonSync(errorFilePath, [], { spaces: 2 })
  } catch (e) {
    console.error('[error-checker] Failed to clear error log:', e)
  }
}

/**
 * Mark all current errors for expiration after the grace period
 */
export function markErrorsForExpiration() {
  try {
    const errors = fs.readJsonSync(errorFilePath, { throws: false }) || []
    const expirationTime = new Date(Date.now() + GRACE_PERIOD_MS).toISOString()
    
    const updatedErrors = errors.map((error: ErrorRecord) => ({
      ...error,
      expiresAt: error.expiresAt || expirationTime
    }))
    
    fs.writeJsonSync(errorFilePath, updatedErrors, { spaces: 2 })
  } catch (e) {
    console.error('[error-checker] Failed to mark errors for expiration:', e)
  }
}

/**
 * Remove expired errors from the log
 */
function cleanupExpiredErrors() {
  try {
    const errors = fs.readJsonSync(errorFilePath, { throws: false }) || []
    const now = new Date().toISOString()
    
    const activeErrors = errors.filter((error: ErrorRecord) => 
      !error.expiresAt || error.expiresAt > now
    )
    
    if (activeErrors.length !== errors.length) {
      fs.writeJsonSync(errorFilePath, activeErrors, { spaces: 2 })
    }
  } catch (e) {
    console.error('[error-checker] Failed to cleanup expired errors:', e)
  }
}

/**
 * Atomically reads the log, adds a new error with deduplication, and writes it back.
 */
export function addErrorToLog(error: Omit<ErrorRecord, 'hash'>) {
  try {
    cleanupExpiredErrors() // Clean up before adding
    
    const errors = fs.readJsonSync(errorFilePath, { throws: false }) || []
    const errorHash = generateErrorHash(error)
    
    // Check if this error already exists (by hash)
    const existingIndex = errors.findIndex((e: ErrorRecord) => e.hash === errorHash)
    
    const newError: ErrorRecord = {
      ...error,
      hash: errorHash,
      timestamp: error.timestamp || new Date().toISOString()
    }
    
    if (existingIndex >= 0) {
      // Replace existing error with updated timestamp, remove expiration
      errors[existingIndex] = newError
    } else {
      // Add new error
      errors.push(newError)
    }
    
    fs.writeJsonSync(errorFilePath, errors, { spaces: 2 })
  } catch (e) {
    console.error('[error-checker] Failed to add error to log:', e)
  }
}

/**
 * Reads the entire error log from the file, filtering out expired errors.
 */
export function getErrorsFromLog(): ErrorRecord[] {
  try {
    cleanupExpiredErrors() // Clean up before reading
    const errors = fs.readJsonSync(errorFilePath, { throws: false }) || []
    const now = new Date().toISOString()
    
    // Return only non-expired errors
    return errors.filter((error: ErrorRecord) => 
      !error.expiresAt || error.expiresAt > now
    )
  } catch (e) {
    console.error('[error-checker] Failed to read error log:', e)
    return []
  }
}