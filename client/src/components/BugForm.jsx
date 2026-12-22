import { useState } from 'react';
import { Link } from 'react-router-dom';

const emptyBug = {
  title: '',
  description: '',
  severity: 'medium',
  status: 'open',
  assignee: '',
  sprint: 1,
};

export function BugForm({ initial, submitLabel, onSubmit }) {
  const [values, setValues] = useState({ ...emptyBug, ...initial });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  function change(event) {
    const { name, value } = event.target;
    setValues((current) => ({
      ...current,
      [name]: name === 'sprint' ? Number(value) : value,
    }));
  }

  async function submit(event) {
    event.preventDefault();
    setSaving(true);
    setErrors({});
    setFormError('');
    try {
      await onSubmit(values);
    } catch (error) {
      setErrors(error.errors || {});
      setFormError(error.message || 'Could not save this bug.');
    } finally {
      setSaving(false);
    }
  }

  function fieldError(name) {
    return errors[name] ? (
      <span className="field-error" role="alert">{errors[name]}</span>
    ) : null;
  }

  return (
    <form className="bug-form" onSubmit={submit} noValidate>
      {formError && <p className="form-error" role="alert">{formError}</p>}
      <label>
        Title
        <input name="title" value={values.title} onChange={change} maxLength="100" />
        {fieldError('title')}
      </label>
      <label>
        Description
        <textarea name="description" value={values.description} onChange={change} rows="4" />
        {fieldError('description')}
      </label>
      <div className="form-grid">
        <label>
          Severity
          <select name="severity" value={values.severity} onChange={change}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
          {fieldError('severity')}
        </label>
        <label>
          Status
          <select name="status" value={values.status} onChange={change}>
            <option value="open">Open</option>
            <option value="in-progress">In progress</option>
            <option value="resolved">Resolved</option>
          </select>
          {fieldError('status')}
        </label>
        <label>
          Assignee
          <input name="assignee" value={values.assignee} onChange={change} />
          {fieldError('assignee')}
        </label>
        <label>
          Sprint
          <input name="sprint" type="number" min="1" max="52" value={values.sprint} onChange={change} />
          {fieldError('sprint')}
        </label>
      </div>
      <div className="actions">
        <button type="submit" className="button primary" disabled={saving}>
          {saving ? 'Saving...' : submitLabel}
        </button>
        <Link className="button" to="/bugs">Cancel</Link>
      </div>
    </form>
  );
}
