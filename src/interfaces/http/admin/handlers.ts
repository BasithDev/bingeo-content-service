import type { DeleteDraftUseCase } from '@application/usecases/admin/delete-draft.usecase';
import type { GetDraftUseCase } from '@application/usecases/admin/get-draft.usecase';
import type { ListDraftsUseCase } from '@application/usecases/admin/list-drafts.usecase';
import type { SaveDraftUseCase } from '@application/usecases/admin/save-draft.usecase';
import type { Context } from 'hono';
import { HttpStatus } from '../constants/http-status.enum';
import { ContentDraftSchema } from './schemas';

export class AdminController {
  constructor(
    private readonly listDraftsUC: ListDraftsUseCase,
    private readonly getDraftUC: GetDraftUseCase,
    private readonly saveDraftUC: SaveDraftUseCase,
    private readonly deleteDraftUC: DeleteDraftUseCase,
  ) {}

  listDrafts = async (c: Context) => {
    const drafts = await this.listDraftsUC.execute();
    return c.json({ data: drafts }, HttpStatus.OK);
  };

  getDraft = async (c: Context) => {
    const id = c.req.param('id');
    const draft = await this.getDraftUC.execute(id);
    return c.json({ data: draft }, HttpStatus.OK);
  };

  saveDraft = async (c: Context) => {
    const body = await c.req.json();
    const draft = ContentDraftSchema.parse(body);
    await this.saveDraftUC.execute(draft);
    return c.json({ message: 'Draft saved' }, HttpStatus.OK);
  };

  deleteDraft = async (c: Context) => {
    const id = c.req.param('id');
    await this.deleteDraftUC.execute(id);
    return c.body(null, HttpStatus.NO_CONTENT);
  };
}
