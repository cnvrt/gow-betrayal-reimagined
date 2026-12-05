import * as Phaser from "phaser";
import { CompositeAnimPlayer } from "./CompositeAnimPlayer";

export type QTEStage = "IDLE" | "PROMPT" | "SUCCESS" | "FAIL";
export type QTEResolvedOutcome = "NONE" | "SUCCESS" | "FAIL";

/**
 * Directional Quick Time Event & Finisher System matching `e.java` (lines 2077-2079, 5191-5243, 7019-7027):
 * - Prompts: Up (1), Left (2), Fire (8), Right (5), Down (6)
 * - Displayed using AnimBank `1027` (icons: `fV = [2, 4, 5, 6, 8]`)
 * - Half-speed slow-motion window (`hI = 1`) bound to Kratos's hold animation completion
 * - Multi-step sequences (Slot Class 2 = 2 inputs, Slot Class 3 = 3 inputs)
 */
export class QTEManager {
  private scene: Phaser.Scene;
  private promptPlayer: CompositeAnimPlayer;
  public stage: QTEStage = "IDLE";
  public resolvedOutcome: QTEResolvedOutcome = "NONE";

  public activePromptAction: number = 0; // Action code required
  public promptAnimIndex: number = 0;
  public totalSteps: number = 2;
  public currentStep: number = 0;
  private lastPromptIdx: number = -1;

  public targetEnemyIdx: number = -1;

  public get isActive(): boolean {
    return this.stage !== "IDLE";
  }

  // Key codes mapping from fV = [2, 4, 5, 6, 8] in Bank 1027
  private static readonly PROMPT_ACTIONS = [1, 2, 8, 5, 6]; // Up, Left, Action, Right, Down
  private static readonly PROMPT_ANIMS = [2, 4, 5, 6, 8];

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.promptPlayer = new CompositeAnimPlayer(scene, 1027, -1, 0, 1040);
    this.promptPlayer.container.setDepth(65);
    this.promptPlayer.container.setVisible(false);
  }

  public startQTE(enemyIdx: number, steps: number, x: number, y: number): void {
    this.targetEnemyIdx = enemyIdx;
    this.totalSteps = steps;
    this.currentStep = 0;
    this.stage = "PROMPT";
    this.resolvedOutcome = "NONE";
    this.promptPlayer.setPosition(x, y);
    this.nextPrompt();
  }

  public setPromptPosition(x: number, y: number): void {
    this.promptPlayer.setPosition(x, y);
  }

  private nextPrompt(): void {
    let nextIdx: number;
    do {
      nextIdx = Math.floor(Math.random() * QTEManager.PROMPT_ACTIONS.length);
    } while (nextIdx === this.lastPromptIdx);
    this.lastPromptIdx = nextIdx;
    this.activePromptAction = QTEManager.PROMPT_ACTIONS[nextIdx];
    this.promptAnimIndex = QTEManager.PROMPT_ANIMS[nextIdx];
    this.promptPlayer.setAnimation(this.promptAnimIndex);
    this.promptPlayer.container.setVisible(true);
  }

  public handleInput(actionCode: number): "CORRECT" | "WRONG" | "NONE" {
    if (this.stage === "IDLE" || this.resolvedOutcome !== "NONE") return "NONE";
    if (
      actionCode === 0 ||
      actionCode === 4 ||
      actionCode === 9 ||
      actionCode === 27 ||
      actionCode === 29
    ) {
      return "NONE";
    }

    if (actionCode === this.activePromptAction) {
      this.currentStep++;
      if (this.currentStep >= this.totalSteps) {
        this.resolvedOutcome = "SUCCESS";
        this.stage = "SUCCESS";
        this.promptPlayer.container.setVisible(false);
      } else {
        this.nextPrompt();
      }
      return "CORRECT";
    }

    this.resolvedOutcome = "FAIL";
    this.stage = "FAIL";
    this.promptPlayer.container.setVisible(false);
    return "WRONG";
  }

  public update(dtMs: number): void {
    if (this.stage === "PROMPT" && this.resolvedOutcome === "NONE") {
      this.promptPlayer.update(dtMs);
    }
  }

  public consumeOutcome(): "SUCCESS" | "FAIL" {
    const outcome = this.resolvedOutcome === "SUCCESS" ? "SUCCESS" : "FAIL";
    this.stage = "IDLE";
    this.resolvedOutcome = "NONE";
    this.targetEnemyIdx = -1;
    this.promptPlayer.container.setVisible(false);
    return outcome;
  }

  public cancel(): void {
    this.stage = "IDLE";
    this.resolvedOutcome = "NONE";
    this.targetEnemyIdx = -1;
    this.promptPlayer.container.setVisible(false);
  }

  public destroy(): void {
    this.promptPlayer.destroy();
  }
}
