/- Shared behavior properties. Each property is one observation, recorded by
   a test, and one predicate that says whether the property held. -/

namespace Utdk

/-- Any JSON value, kept as text. -/
structure Json where
  text : String
deriving DecidableEq, Repr

/-- One write, acknowledged, followed by a read of the same key with no other writers. -/
structure ReadAfterWrite where
  written : String
  read : Option String
deriving Repr

def seesLatestWrite (o : ReadAfterWrite) : Bool := o.read == some o.written

/-- A batch of writes that definitely succeeded or was definitely refused.
    `applied[i]` says whether write `i` took effect. -/
structure AtomicBatch where
  succeeded : Bool
  applied : List Bool
deriving Repr

def allOrNothing (o : AtomicBatch) : Bool := !o.applied.isEmpty && o.applied.all (· == o.succeeded)

/-- A write guarded by a condition the caller knows to be true or false. -/
structure GuardedWrite where
  conditionHolds : Bool
  accepted : Bool
  changed : Bool
deriving Repr

def conditionalWrite (o : GuardedWrite) : Bool :=
  o.accepted == o.conditionHolds && o.changed == o.conditionHolds

/-- The state left by one call, and the state left after repeating it. -/
structure RepeatedWrite where
  once : String
  twice : String
deriving Repr

def idempotentRetry (o : RepeatedWrite) : Bool := o.once == o.twice

/-- A value stored with a lifetime, read before and after it ran out. -/
structure Expiry where
  presentBefore : Bool
  presentAfter : Bool
deriving Repr

def expires (o : Expiry) : Bool := o.presentBefore && !o.presentAfter

end Utdk
