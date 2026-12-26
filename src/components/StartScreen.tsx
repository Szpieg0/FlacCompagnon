// The empty window: the analysis target with its two native pickers, next to
// the one-file preview target.
import { Button } from "@phemios/ui";
import { Dropzone } from "./Dropzone";
import "./StartScreen.css";

export interface StartScreenProps {
  overList: boolean;
  overPreview: boolean;
  onPickFolders: () => void;
  onPickFiles: () => void;
  onPreview: () => void;
}
export function StartScreen(props: StartScreenProps) {
  return (
    <div class="start-dropzones">
      <Dropzone
        kind="list"
        dragOver={props.overList}
        onPick={props.onPickFolders}
        actions={
          <>
            <Button onClick={props.onPickFolders}>Choose folders…</Button>
            <Button onClick={props.onPickFiles}>Choose files…</Button>
          </>
        }
      />
      <Dropzone kind="preview" dragOver={props.overPreview} onPick={props.onPreview} />
    </div>
  );
}
