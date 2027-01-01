export interface BaseNode<T extends BaseNode<T>> {
  children: T[];
}

function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }

  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

export class NestedDragDropDatasource<T extends BaseNode<T>> {
  data!: T;
  id!: string;
  children: NestedDragDropDatasource<T>[] = [];

  constructor(data: T) {
    this.data = data;
    this.id = createId();
    if(data.children) {
      data.children.forEach((item) => {
        const source = new NestedDragDropDatasource<T>(item);
        this.children.push(source);
      });
    }
  }
}
