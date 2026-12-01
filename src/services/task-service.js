import { randomUUID } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { config } from '../config.js';
import { HttpError } from '../utils/http-error.js';

const allowedStatuses = new Set(['pending', 'in_progress', 'completed']);
const allowedPriorities = new Set(['low', 'medium', 'high']);
const sortFields = new Set(['createdAt', 'updatedAt', 'title', 'priority', 'status', 'assignee']);
const priorityRank = { low: 1, medium: 2, high: 3 };

async function readAll() {
  try {
    const content = await fs.readFile(config.dataFile, 'utf8');
    const tasks = JSON.parse(content);
    if (!Array.isArray(tasks)) throw new Error('Task data must be a JSON array.');
    return tasks;
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
}

async function writeAll(tasks) {
  await fs.mkdir(path.dirname(config.dataFile), { recursive: true });
  const temporaryFile = `${config.dataFile}.${process.pid}.tmp`;
  await fs.writeFile(temporaryFile, `${JSON.stringify(tasks, null, 2)}\n`, 'utf8');
  await fs.rename(temporaryFile, config.dataFile);
}

function assertEnum(value, allowed, field) {
  if (value !== undefined && !allowed.has(value)) throw new HttpError(400, `Invalid ${field} filter.`);
}

export const taskService = {
  async create(input) {
    const tasks = await readAll();
    const now = new Date().toISOString();
    const task = {
      id: randomUUID(), title: input.title, description: input.description ?? '',
      status: input.status ?? 'pending', priority: input.priority ?? 'medium',
      assignee: input.assignee ?? '', project: input.project ?? '',
      createdAt: now, updatedAt: now,
    };
    tasks.push(task);
    await writeAll(tasks);
    return task;
  },

  async list(query) {
    assertEnum(query.status, allowedStatuses, 'status');
    assertEnum(query.priority, allowedPriorities, 'priority');
    const page = query.page === undefined ? 1 : Number(query.page);
    const limit = query.limit === undefined ? 10 : Number(query.limit);
    if (!Number.isInteger(page) || page < 1) throw new HttpError(400, 'page must be a positive integer.');
    if (!Number.isInteger(limit) || limit < 1 || limit > 100) throw new HttpError(400, 'limit must be an integer from 1 to 100.');
    const sort = query.sort ?? 'createdAt';
    const order = query.order ?? 'desc';
    if (!sortFields.has(sort)) throw new HttpError(400, `sort must be one of: ${[...sortFields].join(', ')}.`);
    if (!['asc', 'desc'].includes(order)) throw new HttpError(400, 'order must be asc or desc.');
    const keyword = (query.keyword ?? '').trim().toLocaleLowerCase();
    const assignee = (query.assignee ?? '').trim().toLocaleLowerCase();
    if (keyword.length > 200) throw new HttpError(400, 'keyword must be at most 200 characters.');

    let tasks = await readAll();
    tasks = tasks.filter((task) => {
      if (query.status && task.status !== query.status) return false;
      if (query.priority && task.priority !== query.priority) return false;
      if (assignee && !task.assignee.toLocaleLowerCase().includes(assignee)) return false;
      if (keyword && !`${task.title} ${task.description}`.toLocaleLowerCase().includes(keyword)) return false;
      return true;
    });
    tasks.sort((a, b) => {
      let comparison;
      if (sort === 'priority') comparison = priorityRank[a.priority] - priorityRank[b.priority];
      else comparison = String(a[sort] ?? '').localeCompare(String(b[sort] ?? ''), undefined, { numeric: true });
      return comparison * (order === 'asc' ? 1 : -1);
    });
    const total = tasks.length;
    const totalPages = Math.ceil(total / limit);
    return { data: tasks.slice((page - 1) * limit, page * limit), pagination: { page, limit, total, totalPages } };
  },

  async get(id) {
    const task = (await readAll()).find((item) => item.id === id);
    if (!task) throw new HttpError(404, `Task '${id}' was not found.`);
    return task;
  },

  async update(id, input) {
    const tasks = await readAll();
    const index = tasks.findIndex((item) => item.id === id);
    if (index < 0) throw new HttpError(404, `Task '${id}' was not found.`);
    tasks[index] = { ...tasks[index], ...input, updatedAt: new Date().toISOString() };
    await writeAll(tasks);
    return tasks[index];
  },

  async remove(id) {
    const tasks = await readAll();
    const index = tasks.findIndex((item) => item.id === id);
    if (index < 0) throw new HttpError(404, `Task '${id}' was not found.`);
    const [deleted] = tasks.splice(index, 1);
    await writeAll(tasks);
    return deleted;
  },

  async reports() {
    const tasks = await readAll();
    const byStatus = Object.fromEntries([...allowedStatuses].map((status) => [status, tasks.filter((task) => task.status === status).length]));
    const byPriority = Object.fromEntries([...allowedPriorities].map((priority) => [priority, tasks.filter((task) => task.priority === priority).length]));
    return {
      totalTasks: tasks.length,
      completedTasks: byStatus.completed,
      pendingTasks: byStatus.pending,
      byStatus,
      byPriority,
    };
  },
};
