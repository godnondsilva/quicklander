import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { GripVertical, X, Eye, EyeOff, RotateCcw } from "lucide-react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type {
  ActiveSection,
  SectionTemplate,
  ConfigField,
} from "@/types/landing-page";

interface DynamicSectionManagerProps {
  activeSections: ActiveSection[];
  availableTemplates: SectionTemplate[];
  onAddSection: (type: string) => void;
  onRemoveSection: (sectionId: string) => void;
  onReorderSections: (activeId: string, overId: string) => void;
  onUpdateSectionConfig: (
    sectionId: string,
    fieldId: string,
    value: any,
  ) => void;
  onToggleSectionVisibility: (sectionId: string) => void;
  onResetSections: () => void;
  getSectionTemplate: (type: string) => SectionTemplate | undefined;
}

interface SortableSectionItemProps {
  activeSection: ActiveSection;
  template: SectionTemplate | undefined;
  index: number;
  onRemoveSection: (sectionId: string) => void;
  onUpdateSectionConfig: (
    sectionId: string,
    fieldId: string,
    value: any,
  ) => void;
  onToggleSectionVisibility: (sectionId: string) => void;
}

function SortableSectionItem({
  activeSection,
  template,
  index,
  onRemoveSection,
  onUpdateSectionConfig,
  onToggleSectionVisibility,
}: SortableSectionItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: activeSection.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  if (!template) return null;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`border rounded-lg shadow-sm transition-opacity ${
        isDragging ? "opacity-50" : ""
      } ${
        activeSection.visible
          ? "bg-card text-card-foreground"
          : "bg-muted/50 text-muted-foreground opacity-60"
      }`}
    >
      {/* Section Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <button
            {...attributes}
            {...listeners}
            className="cursor-grab hover:cursor-grabbing p-1 rounded hover:bg-muted focus:outline-none focus:ring-2 focus:ring-primary"
            aria-label="Drag to reorder"
          >
            <GripVertical className="h-4 w-4 text-muted-foreground" />
          </button>

          <Badge variant="secondary" className="text-xs">
            {index + 1}
          </Badge>
          <div>
            <h4
              className={`font-medium ${!activeSection.visible ? "line-through" : ""}`}
            >
              {template.name}
            </h4>
            <p className="text-sm text-muted-foreground">
              {template.description}
            </p>
          </div>
          {Object.keys(activeSection.config).length > 0 && (
            <Badge variant="outline" className="text-xs">
              {Object.keys(activeSection.config).length} setting
              {Object.keys(activeSection.config).length !== 1 ? "s" : ""}
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-1">
          {/* Toggle Visibility */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onToggleSectionVisibility(activeSection.id)}
            className="h-8 w-8 text-muted-foreground hover:text-foreground"
            title={activeSection.visible ? "Hide section" : "Show section"}
          >
            {activeSection.visible ? (
              <Eye className="h-4 w-4" />
            ) : (
              <EyeOff className="h-4 w-4" />
            )}
          </Button>

          {/* Remove */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onRemoveSection(activeSection.id)}
            className="h-8 w-8 text-destructive hover:text-destructive"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Section Configuration */}
      {template.configGroups.length > 0 && (
        <div
          className={`border-t ${activeSection.visible ? "bg-muted/20" : "bg-muted/10"}`}
        >
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="options" className="border-none">
              <AccordionTrigger className="px-4 py-3 text-sm font-medium">
                Configuration Options
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="space-y-4">
                  {template.configGroups.map((group) => (
                    <div key={group.id} className="space-y-3">
                      <div className="text-sm font-medium text-foreground">
                        {group.label}
                        {group.description && (
                          <p className="text-xs text-muted-foreground font-normal mt-1">
                            {group.description}
                          </p>
                        )}
                      </div>
                      <div className="space-y-3">
                        {renderFieldsWithAccordions(
                          group.fields,
                          activeSection,
                          onUpdateSectionConfig,
                          !activeSection.visible,
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      )}
    </div>
  );
}

// Helper function to check if a field has dependent fields
function hasDependentFields(
  field: ConfigField,
  allFields: ConfigField[],
): boolean {
  return allFields.some(
    (otherField) =>
      otherField.dependsOn && otherField.dependsOn.field === field.id,
  );
}

// Helper function to get dependent fields
function getDependentFields(
  field: ConfigField,
  allFields: ConfigField[],
): ConfigField[] {
  return allFields.filter(
    (otherField) =>
      otherField.dependsOn && otherField.dependsOn.field === field.id,
  );
}

// Helper function to check if field should be visible based on dependencies
function isFieldVisible(
  field: ConfigField,
  config: Record<string, any>,
): boolean {
  if (!field.dependsOn) return true;

  const { field: dependentField, value: expectedValue } = field.dependsOn;
  const currentValue = config[dependentField];

  if (Array.isArray(expectedValue)) {
    return expectedValue.includes(currentValue);
  }

  return currentValue === expectedValue;
}

// Enhanced field rendering with accordions and toggles
function renderFieldsWithAccordions(
  fields: ConfigField[],
  activeSection: ActiveSection,
  onUpdateSectionConfig: (
    sectionId: string,
    fieldId: string,
    value: any,
  ) => void,
  disabled: boolean,
) {
  const rootFields = fields.filter((field) => !field.dependsOn);
  const allFields = fields;

  return rootFields.map((field) => {
    const hasChildren = hasDependentFields(field, allFields);
    const dependentFields = getDependentFields(field, allFields);
    const currentValue =
      activeSection.config[field.id] ?? field.defaultValue ?? false;

    // For toggle fields with children, render as accordion
    if (field.type === "toggle" && hasChildren) {
      return (
        <Accordion
          key={field.id}
          type="single"
          collapsible
          className="border rounded-lg"
          value={currentValue ? field.id : ""}
          onValueChange={(value) => {
            // If accordion is being opened (value is the field.id), enable the toggle
            // If accordion is being closed (value is empty), disable the toggle
            const shouldEnable = value === field.id;
            if (currentValue !== shouldEnable) {
              onUpdateSectionConfig(activeSection.id, field.id, shouldEnable);
            }
          }}
        >
          <AccordionItem value={field.id} className="border-none">
            <AccordionTrigger className="px-4 py-3 text-sm font-medium hover:no-underline">
              <div className="flex items-center justify-between w-full mr-4">
                <span>{field.label}</span>
                <Switch
                  checked={currentValue}
                  onCheckedChange={(checked) =>
                    onUpdateSectionConfig(activeSection.id, field.id, checked)
                  }
                  disabled={disabled}
                  className="mr-2"
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <div className="space-y-3 pl-4 border-l-2 border-muted">
                {dependentFields
                  .filter((depField) =>
                    isFieldVisible(depField, activeSection.config),
                  )
                  .map((depField) =>
                    renderSingleField(
                      depField,
                      activeSection,
                      onUpdateSectionConfig,
                      disabled,
                    ),
                  )}
              </div>
              {field.description && (
                <p className="text-xs text-muted-foreground mt-3 px-4">
                  {field.description}
                </p>
              )}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      );
    }

    // For standalone toggles, render as toggle switch
    if (field.type === "toggle" && !hasChildren) {
      return (
        <div
          key={field.id}
          className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors"
        >
          <div className="flex-1">
            <Label
              className="text-sm font-medium cursor-pointer"
              htmlFor={`${activeSection.id}-${field.id}`}
            >
              {field.label}
            </Label>
            {field.description && (
              <p className="text-xs text-muted-foreground mt-1">
                {field.description}
              </p>
            )}
          </div>
          <Switch
            id={`${activeSection.id}-${field.id}`}
            checked={currentValue}
            onCheckedChange={(checked) =>
              onUpdateSectionConfig(activeSection.id, field.id, checked)
            }
            disabled={disabled}
          />
        </div>
      );
    }

    // For other field types, render normally
    return renderSingleField(
      field,
      activeSection,
      onUpdateSectionConfig,
      disabled,
    );
  });
}

// Render a single non-toggle field
function renderSingleField(
  field: ConfigField,
  activeSection: ActiveSection,
  onUpdateSectionConfig: (
    sectionId: string,
    fieldId: string,
    value: any,
  ) => void,
  disabled: boolean,
) {
  const currentValue =
    activeSection.config[field.id] ?? field.defaultValue ?? "";

  return (
    <div key={field.id} className="space-y-2">
      <Label className="text-sm font-medium">{field.label}</Label>

      {field.type === "select" && (
        <Select
          value={currentValue?.toString() || ""}
          onValueChange={(value) =>
            onUpdateSectionConfig(activeSection.id, field.id, value)
          }
          disabled={disabled}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder={`Select ${field.label.toLowerCase()}`} />
          </SelectTrigger>
          <SelectContent>
            {field.options?.map((option) => (
              <SelectItem
                key={option.id}
                value={option.value?.toString() || option.id}
              >
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}

      {field.type === "text" && (
        <input
          type="text"
          value={currentValue?.toString() || ""}
          onChange={(e) =>
            onUpdateSectionConfig(activeSection.id, field.id, e.target.value)
          }
          disabled={disabled}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          placeholder={`Enter ${field.label.toLowerCase()}`}
        />
      )}

      {field.type === "number" && (
        <input
          type="number"
          value={currentValue?.toString() || ""}
          onChange={(e) =>
            onUpdateSectionConfig(
              activeSection.id,
              field.id,
              parseInt(e.target.value) || 0,
            )
          }
          disabled={disabled}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          placeholder={`Enter ${field.label.toLowerCase()}`}
        />
      )}

      {field.type === "multiselect" && (
        <div className="space-y-2">
          {field.options?.map((option) => (
            <div key={option.id} className="flex items-center space-x-2">
              <Checkbox
                id={`${activeSection.id}-${field.id}-${option.id}`}
                checked={
                  Array.isArray(currentValue)
                    ? currentValue.includes(option.value || option.id)
                    : false
                }
                onCheckedChange={(checked) => {
                  const currentArray = Array.isArray(currentValue)
                    ? currentValue
                    : [];
                  const valueToToggle = option.value || option.id;
                  const newArray = checked
                    ? [...currentArray, valueToToggle]
                    : currentArray.filter((v) => v !== valueToToggle);
                  onUpdateSectionConfig(activeSection.id, field.id, newArray);
                }}
                disabled={disabled}
              />
              <Label
                htmlFor={`${activeSection.id}-${field.id}-${option.id}`}
                className="text-sm cursor-pointer"
              >
                {option.label}
              </Label>
            </div>
          ))}
        </div>
      )}

      {field.description && (
        <p className="text-xs text-muted-foreground">{field.description}</p>
      )}
    </div>
  );
}

export function DynamicSectionManager({
  activeSections,
  availableTemplates,
  onAddSection,
  onRemoveSection,
  onReorderSections,
  onUpdateSectionConfig,
  onToggleSectionVisibility,
  onResetSections,
  getSectionTemplate,
}: DynamicSectionManagerProps) {
  const [selectValue, setSelectValue] = useState<string>("");
  const sortedSections = [...activeSections].sort((a, b) => a.order - b.order);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (active.id !== over?.id && over) {
      const activeId = String(active.id);
      const overId = String(over.id);

      // Drag end - reordering sections
      onReorderSections(activeId, overId);
    }
  }

  const handleAddSection = (type: string) => {
    if (type) {
      onAddSection(type);
      setSelectValue(""); // Reset the select back to placeholder
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <CardTitle>Landing Page Sections</CardTitle>
            <CardDescription>
              Add, remove, and reorder sections for your landing page.
            </CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={onResetSections}
            className="flex items-center gap-2"
            title="Reset to default sections"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Add Section Dropdown */}
        <div>
          <Select value={selectValue} onValueChange={handleAddSection}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a section to add..." />
            </SelectTrigger>
            <SelectContent>
              {availableTemplates.map((template) => (
                <SelectItem key={template.id} value={template.id}>
                  <div>
                    <div className="font-medium">{template.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {template.description}
                    </div>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Active Sections */}
        <div className="space-y-3">
          {sortedSections.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No sections added yet. Select a section from the dropdown above to
              get started.
            </div>
          ) : (
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={sortedSections.map((section) => section.id)}
                strategy={verticalListSortingStrategy}
              >
                <div className="space-y-3">
                  {sortedSections.map((activeSection, index) => {
                    const template = getSectionTemplate(activeSection.type);

                    return (
                      <SortableSectionItem
                        key={activeSection.id}
                        activeSection={activeSection}
                        template={template}
                        index={index}
                        onRemoveSection={onRemoveSection}
                        onUpdateSectionConfig={onUpdateSectionConfig}
                        onToggleSectionVisibility={onToggleSectionVisibility}
                      />
                    );
                  })}
                </div>
              </SortableContext>
            </DndContext>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
