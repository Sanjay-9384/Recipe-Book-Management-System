import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, ArrowLeft, Image as ImageIcon, Sparkles, ChefHat } from 'lucide-react';
import api from '../services/api';
import { handleImageError } from '../utils/imageFallback';
import toast from 'react-hot-toast';
import './RecipeForm.css';

const categories = ['Breakfast', 'Lunch', 'Dinner', 'Snacks', 'Desserts', 'Drinks', 'Other'];
const difficulties = ['Easy', 'Medium', 'Hard'];

const AddRecipe = () => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    imageUrl: '',
    category: 'Dinner',
    cuisine: 'Indian',
    preparationTime: 15,
    cookingTime: 25,
    servings: 4,
    difficulty: 'Easy',
    calories: '',
    protein: '',
    carbs: '',
    fat: '',
  });

  const [ingredients, setIngredients] = useState([
    { name: '', quantity: '', unit: '' },
    { name: '', quantity: '', unit: '' },
  ]);

  const [instructions, setInstructions] = useState(['', '']);

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  // Ingredients Handlers
  const handleIngredientChange = (index, field, value) => {
    const updated = [...ingredients];
    updated[index][field] = value;
    setIngredients(updated);
  };

  const addIngredientRow = () => {
    setIngredients([...ingredients, { name: '', quantity: '', unit: '' }]);
  };

  const removeIngredientRow = (index) => {
    if (ingredients.length <= 1) {
      toast.error('Recipe must have at least one ingredient.');
      return;
    }
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  // Instructions Handlers
  const handleInstructionChange = (index, value) => {
    const updated = [...instructions];
    updated[index] = value;
    setInstructions(updated);
  };

  const addInstructionStep = () => {
    setInstructions([...instructions, '']);
  };

  const removeInstructionStep = (index) => {
    if (instructions.length <= 1) {
      toast.error('Recipe must have at least one instruction step.');
      return;
    }
    setInstructions(instructions.filter((_, i) => i !== index));
  };

  // Form Validation
  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.imageUrl.trim()) newErrors.imageUrl = 'Image URL is required';
    if (!formData.cuisine.trim()) newErrors.cuisine = 'Cuisine type is required';
    if (!formData.preparationTime || formData.preparationTime < 0) {
      newErrors.preparationTime = 'Valid preparation time is required';
    }
    if (!formData.cookingTime || formData.cookingTime < 0) {
      newErrors.cookingTime = 'Valid cooking time is required';
    }
    if (!formData.servings || formData.servings < 1) {
      newErrors.servings = 'At least 1 serving is required';
    }

    const validIngredients = ingredients.filter((ing) => ing.name.trim() && ing.quantity.trim());
    if (validIngredients.length === 0) {
      newErrors.ingredients = 'Please provide at least one valid ingredient (with name and quantity)';
    }

    const validInstructions = instructions.filter((step) => step.trim());
    if (validInstructions.length === 0) {
      newErrors.instructions = 'Please provide at least one instruction step';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      toast.error('Please fix the errors in the form.');
      return;
    }

    try {
      setSubmitting(true);

      const payload = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        imageUrl: formData.imageUrl.trim(),
        category: formData.category,
        cuisine: formData.cuisine.trim(),
        preparationTime: Number(formData.preparationTime),
        cookingTime: Number(formData.cookingTime),
        servings: Number(formData.servings),
        difficulty: formData.difficulty,
        ingredients: ingredients
          .filter((ing) => ing.name.trim())
          .map((ing) => ({
            name: ing.name.trim(),
            quantity: ing.quantity.trim(),
            unit: ing.unit.trim(),
          })),
        instructions: instructions.filter((step) => step.trim()),
        nutrition: {
          calories: Number(formData.calories) || 0,
          protein: formData.protein.trim(),
          carbs: formData.carbs.trim(),
          fat: formData.fat.trim(),
        },
      };

      const res = await api.post('/recipes', payload);
      if (res.data.success) {
        toast.success('Recipe published successfully! 🍳');
        navigate(`/recipes/${res.data.recipe._id}`);
      }
    } catch (error) {
      console.error('Failed to create recipe:', error);
      toast.error(error.response?.data?.message || 'Failed to publish recipe.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="recipe-form-page">
      <div className="container form-container">
        {/* Top Header */}
        <div className="form-header-bar">
          <button type="button" onClick={() => navigate(-1)} className="back-btn">
            <ArrowLeft size={18} />
            <span>Back</span>
          </button>
          <div className="form-title-group">
            <h1 className="form-main-heading">Create a New Recipe</h1>
            <p className="form-sub-heading">
              Fill in your recipe details, ingredients, and step-by-step instructions.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="recipe-editor-form">
          {/* Section 1: Basic Information */}
          <div className="form-section-card">
            <h2 className="section-card-title">1. Basic Information</h2>

            <div className="form-group">
              <label className="form-label" htmlFor="title">Recipe Title *</label>
              <input
                id="title"
                name="title"
                type="text"
                placeholder="e.g. Traditional Paneer Butter Masala"
                value={formData.title}
                onChange={handleChange}
                className={`form-input ${errors.title ? 'input-error' : ''}`}
              />
              {errors.title && <span className="form-error">{errors.title}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="description">Short Description *</label>
              <textarea
                id="description"
                name="description"
                rows={3}
                placeholder="Give a brief overview of why this dish is special, taste notes, or backstory..."
                value={formData.description}
                onChange={handleChange}
                className={`form-textarea ${errors.description ? 'input-error' : ''}`}
              />
              {errors.description && <span className="form-error">{errors.description}</span>}
            </div>

            {/* Image URL & Live Preview */}
            <div className="form-group">
              <label className="form-label" htmlFor="imageUrl">Recipe Image URL *</label>
              <input
                id="imageUrl"
                name="imageUrl"
                type="url"
                placeholder="https://images.unsplash.com/photo-..."
                value={formData.imageUrl}
                onChange={handleChange}
                className={`form-input ${errors.imageUrl ? 'input-error' : ''}`}
              />
              {errors.imageUrl && <span className="form-error">{errors.imageUrl}</span>}

              {formData.imageUrl && (
                <div className="image-preview-box">
                  <span className="preview-label">Image Preview:</span>
                  <img
                    src={formData.imageUrl}
                    alt="Preview"
                    className="image-preview"
                    onError={handleImageError}
                  />
                </div>
              )}
            </div>

            {/* Category & Cuisine Row */}
            <div className="form-row-2">
              <div className="form-group">
                <label className="form-label" htmlFor="category">Category *</label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="form-select"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="cuisine">Cuisine *</label>
                <input
                  id="cuisine"
                  name="cuisine"
                  type="text"
                  placeholder="e.g. Indian, Italian, Mexican"
                  value={formData.cuisine}
                  onChange={handleChange}
                  className={`form-input ${errors.cuisine ? 'input-error' : ''}`}
                />
                {errors.cuisine && <span className="form-error">{errors.cuisine}</span>}
              </div>
            </div>

            {/* Times, Servings & Difficulty Row */}
            <div className="form-row-4">
              <div className="form-group">
                <label className="form-label" htmlFor="preparationTime">Prep Time (mins) *</label>
                <input
                  id="preparationTime"
                  name="preparationTime"
                  type="number"
                  min="0"
                  value={formData.preparationTime}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="cookingTime">Cook Time (mins) *</label>
                <input
                  id="cookingTime"
                  name="cookingTime"
                  type="number"
                  min="0"
                  value={formData.cookingTime}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="servings">Servings *</label>
                <input
                  id="servings"
                  name="servings"
                  type="number"
                  min="1"
                  value={formData.servings}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="difficulty">Difficulty *</label>
                <select
                  id="difficulty"
                  name="difficulty"
                  value={formData.difficulty}
                  onChange={handleChange}
                  className="form-select"
                >
                  {difficulties.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: Ingredients */}
          <div className="form-section-card">
            <div className="section-card-header">
              <div>
                <h2 className="section-card-title">2. Ingredients *</h2>
                <p className="section-card-sub">Add all components needed for this recipe.</p>
              </div>
              <button
                type="button"
                onClick={addIngredientRow}
                className="btn btn-outline btn-sm"
              >
                <Plus size={16} />
                <span>Add Ingredient</span>
              </button>
            </div>

            {errors.ingredients && <p className="form-error mb-2">{errors.ingredients}</p>}

            <div className="dynamic-rows-list">
              {ingredients.map((ing, idx) => (
                <div key={idx} className="ingredient-input-row">
                  <div className="input-field-grow">
                    <input
                      type="text"
                      placeholder="Ingredient Name (e.g. Basmati Rice)"
                      value={ing.name}
                      onChange={(e) => handleIngredientChange(idx, 'name', e.target.value)}
                      className="form-input"
                    />
                  </div>
                  <div className="input-field-small">
                    <input
                      type="text"
                      placeholder="Quantity (e.g. 2)"
                      value={ing.quantity}
                      onChange={(e) => handleIngredientChange(idx, 'quantity', e.target.value)}
                      className="form-input"
                    />
                  </div>
                  <div className="input-field-small">
                    <input
                      type="text"
                      placeholder="Unit (e.g. cups, tbsp, g)"
                      value={ing.unit}
                      onChange={(e) => handleIngredientChange(idx, 'unit', e.target.value)}
                      className="form-input"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeIngredientRow(idx)}
                    className="row-delete-btn"
                    title="Remove ingredient"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Cooking Instructions */}
          <div className="form-section-card">
            <div className="section-card-header">
              <div>
                <h2 className="section-card-title">3. Cooking Instructions *</h2>
                <p className="section-card-sub">Explain step-by-step how to prepare this dish.</p>
              </div>
              <button
                type="button"
                onClick={addInstructionStep}
                className="btn btn-outline btn-sm"
              >
                <Plus size={16} />
                <span>Add Step</span>
              </button>
            </div>

            {errors.instructions && <p className="form-error mb-2">{errors.instructions}</p>}

            <div className="dynamic-rows-list">
              {instructions.map((step, idx) => (
                <div key={idx} className="instruction-input-row">
                  <div className="step-counter-badge">{idx + 1}</div>
                  <div className="input-field-grow">
                    <textarea
                      rows={2}
                      placeholder={`Step ${idx + 1} instructions...`}
                      value={step}
                      onChange={(e) => handleInstructionChange(idx, e.target.value)}
                      className="form-textarea"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeInstructionStep(idx)}
                    className="row-delete-btn"
                    title="Remove step"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Section 4: Optional Nutrition */}
          <div className="form-section-card">
            <h2 className="section-card-title">4. Nutrition Facts (Optional)</h2>
            <p className="section-card-sub">Estimated nutritional value per single serving.</p>

            <div className="form-row-4">
              <div className="form-group">
                <label className="form-label" htmlFor="calories">Calories (kcal)</label>
                <input
                  id="calories"
                  name="calories"
                  type="number"
                  min="0"
                  placeholder="e.g. 350"
                  value={formData.calories}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="protein">Protein</label>
                <input
                  id="protein"
                  name="protein"
                  type="text"
                  placeholder="e.g. 12g"
                  value={formData.protein}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="carbs">Carbohydrates</label>
                <input
                  id="carbs"
                  name="carbs"
                  type="text"
                  placeholder="e.g. 45g"
                  value={formData.carbs}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="fat">Fat</label>
                <input
                  id="fat"
                  name="fat"
                  type="text"
                  placeholder="e.g. 10g"
                  value={formData.fat}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="form-submit-bar">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="btn btn-outline"
              disabled={submitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary btn-lg"
              disabled={submitting}
            >
              <Sparkles size={18} />
              <span>{submitting ? 'Publishing Recipe...' : 'Publish Recipe'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddRecipe;
