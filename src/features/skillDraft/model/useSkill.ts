import { useState, useCallback } from 'react';
import { SkillDraft, SkillFormErrors } from '../../../types/registration';
import {
  validateTitle,
  validateDescription,
  validateType,
  validateCategory,
  validateImage,
  validateTags
} from '../../../shared/utils/validators';

