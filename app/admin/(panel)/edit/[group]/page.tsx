import { notFound } from "next/navigation";
import { getGroup, isGroupId } from "@/lib/content";
import { schema } from "@/lib/schema";
import { groupPage } from "@/lib/groupMeta";
import { Editor } from "@/components/admin/Editor";

export default async function EditPage({ params }: { params: Promise<{ group: string }> }) {
  const { group } = await params;
  if (!isGroupId(group)) notFound();
  const def = schema.find((g) => g.id === group);
  if (!def) notFound();
  return (
    <Editor
      key={group}
      groupId={group}
      title={def.title}
      description={def.description}
      fields={def.fields}
      initial={await getGroup(group)}
      viewUrl={groupPage[group] || "/"}
    />
  );
}
