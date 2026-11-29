const { readDb, writeDb } = require('../utils/db');
const { validateEntryInput } = require('../utils/validators');

function generateNumericId(entries) {
  const numericIds = entries
    .map((entry) => Number(entry.id))
    .filter((id) => Number.isInteger(id) && id > 0);

  if (numericIds.length === 0) return 1;
  return Math.max(...numericIds) + 1;
}

function toSleepEntry(entry) {
  return {
    id: entry.id,
    userId: entry.userId,
    date: entry.date,
    bedTime: entry.bedTime,
    wakeTime: entry.wakeTime,
    quality: entry.quality,
  };
}

function isTargetEntry(entryId, targetId) {
  return String(entryId) === String(targetId);
}

async function getEntries(req, res, next) {
  try {
    const db = await readDb();
    const userEntries = db['sleep-entries']
      .filter((entry) => entry.userId === req.auth.userId)
      .map(toSleepEntry);

    return res.status(200).json({ entries: userEntries });
  } catch (error) {
    return next(error);
  }
}

async function createEntry(req, res, next) {
  try {
    const { date, bedTime, wakeTime, quality } = req.body;
    const validationError = validateEntryInput({ date, bedTime, wakeTime, quality });

    if (validationError) {
      return res.status(400).json({ error: validationError });
    }

    const db = await readDb();
    const newEntry = {
      id: generateNumericId(db['sleep-entries']),
      userId: req.auth.userId,
      date,
      bedTime,
      wakeTime,
      quality: Number(quality),
    };

    db['sleep-entries'].push(newEntry);
    await writeDb(db);

    return res.status(201).json({
      message: 'Sleep entry created',
      entry: toSleepEntry(newEntry),
    });
  } catch (error) {
    return next(error);
  }
}

async function updateEntry(req, res, next) {
  try {
    const { id } = req.params;
    const { date, bedTime, wakeTime, quality } = req.body;
    const validationError = validateEntryInput({ date, bedTime, wakeTime, quality });

    if (validationError) {
      return res.status(400).json({ error: validationError });
    }

    const db = await readDb();
    const entry = db['sleep-entries'].find((item) => isTargetEntry(item.id, id));

    if (!entry) {
      return res.status(404).json({ error: 'Sleep entry not found' });
    }

    if (entry.userId !== req.auth.userId) {
      return res.status(404).json({ error: 'Sleep entry not found' });
    }

    entry.date = date;
    entry.bedTime = bedTime;
    entry.wakeTime = wakeTime;
    entry.quality = Number(quality);

    await writeDb(db);

    return res.status(200).json({
      message: 'Sleep entry updated',
      entry: toSleepEntry(entry),
    });
  } catch (error) {
    return next(error);
  }
}

async function deleteEntry(req, res, next) {
  try {
    const { id } = req.params;
    const db = await readDb();
    const index = db['sleep-entries'].findIndex((item) => isTargetEntry(item.id, id));

    if (index === -1) {
      return res.status(404).json({ error: 'Sleep entry not found' });
    }

    if (db['sleep-entries'][index].userId !== req.auth.userId) {
      return res.status(404).json({ error: 'Sleep entry not found' });
    }

    const [deletedEntry] = db['sleep-entries'].splice(index, 1);
    await writeDb(db);

    return res.status(200).json({
      message: 'Sleep entry deleted',
      entry: toSleepEntry(deletedEntry),
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getEntries,
  createEntry,
  updateEntry,
  deleteEntry,
};
